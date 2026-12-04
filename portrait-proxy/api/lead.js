// Booking-form leads → the mailing list. The homepage and pricing "Book a call" forms send
// { name, email, urgency, source, calc?, marketing } here (alongside the n8n webhook they already post to).
// Only someone who ticked the "tips and updates" box (marketing.given) becomes a Resend Contact in the
// "Booked a call" segment; everyone else still books and still alerts #leads. Each decision is kept per
// address in sessions-consent/<emailKey>.json (wording seen, tick time, server time), as for the prototype. Unsubscribes are honoured
// by Resend itself: an unsubscribed contact stays unsubscribed (upsert never touches it).
import { upsertContact, SEGMENTS } from '../lib/resend-contacts.js';
import { EMAIL_RE, emailKey } from '../lib/agent-email.js';
import { readConsent, consentPath, appendConsent } from '../lib/marketing-consent.js';
import { put, get } from '@vercel/blob';
import { applyCors, guard } from '../lib/guard.js';
import { bookingAlertText, LEADS_CHANNEL, isTestBooking } from '../lib/booking-alert.js';

// #leads alert for each booking (replaces the n8n "New Leads Bot" Slack node, whose template had blank
// calculator fields). Off until BOOKING_SLACK_ALERTS=1, so turning it on and turning the n8n Slack node
// off happen together — otherwise every booking is posted twice. Our own test traffic is never posted.
async function postBookingAlert(lead, env = process.env) {
  if (env.BOOKING_SLACK_ALERTS !== '1' || !env.SLACK_BOT_TOKEN) return 'off';
  if (isTestBooking(lead.email, env)) return 'test';
  try {
    const r = await fetch('https://slack.com/api/chat.postMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.SLACK_BOT_TOKEN}` },
      body: JSON.stringify({ channel: env.SLACK_LEADS_CHANNEL || LEADS_CHANNEL, text: bookingAlertText(lead), unfurl_links: false })
    });
    return r.ok ? 'sent' : 'failed';
  } catch { return 'failed'; }
}

async function recordConsent(email, entry, env = process.env) {
  if (!env.BLOB_READ_WRITE_TOKEN) return;
  const key = consentPath(emailKey(email));
  try {
    let prev = null;
    try { const r = await get(key, { access: 'private', useCache: false }); if (r && r.statusCode === 200 && r.stream) prev = await new Response(r.stream).json(); } catch { prev = null; }
    await put(key, JSON.stringify(appendConsent(prev, { ...entry, email })), { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
  } catch { /* a missed record must not fail the booking */ }
}

const clean = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

export default async function handler(req, res) {
  applyCors(req, res);
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
  const email = clean(body && body.email, 120).toLowerCase();
  if (!EMAIL_RE.test(email)) { res.status(400).json({ error: 'Bad email' }); return; }
  if (!(await guard(req, res, 'lead'))) return;
  const name = clean(body.name, 60);
  const calc = body.calc && typeof body.calc === 'object' ? body.calc : null;
  const source = clean(body.source, 40);
  const consent = readConsent(body.marketing);
  const [r] = await Promise.all([
    consent.given ? upsertContact({ email, you: name, segment: SEGMENTS.booking }) : Promise.resolve({ ok: true, skipped: true }),
    postBookingAlert({ name, email, urgency: clean(body.urgency, 40), source, calc }),
    recordConsent(email, { ...consent, form: 'booking', source })
  ]);
  res.status(r.ok ? 200 : 502).json({ ok: r.ok, listed: !r.skipped });
}
