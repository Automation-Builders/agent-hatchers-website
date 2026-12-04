// Booking-form leads → the mailing list. The homepage and pricing "Book a call" forms send
// { name, email, urgency, source, calc? } here (alongside the n8n webhook they already post to), and the
// person becomes a Resend Contact in the "Booked a call" segment. Unsubscribes are honoured
// by Resend itself: an unsubscribed contact stays unsubscribed (upsert never touches it).
import { upsertContact, SEGMENTS } from '../lib/resend-contacts.js';
import { EMAIL_RE } from '../lib/agent-email.js';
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
  const [r] = await Promise.all([
    upsertContact({ email, you: name, segment: SEGMENTS.booking }),
    postBookingAlert({ name, email, urgency: clean(body.urgency, 40), source: clean(body.source, 40), calc })
  ]);
  res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
