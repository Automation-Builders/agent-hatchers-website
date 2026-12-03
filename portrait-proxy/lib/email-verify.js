// Email verification for the prototype: a prospect proves they own the address they gave on
// the hatch screen by typing back a 6-digit code we email them. Nothing about the code is
// stored in plain form — the client holds a signed ticket (expiry + HMAC of email|code|expiry),
// so verifying needs the secret, the ticket and the right code together.
//   VERIFY_SECRET  optional; falls back to UNSUB_SECRET, then SESSIONS_KEY
import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';
import { EMAIL_RE, SENDER } from './agent-email.js';

export const CODE_TTL = 15 * 60 * 1000;
const secretOf = env => env.VERIFY_SECRET || env.UNSUB_SECRET || env.SESSIONS_KEY || '';
const norm = email => String(email || '').trim().toLowerCase();
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const newCode = () => String(randomInt(0, 1_000_000)).padStart(6, '0');

function sign(email, code, exp, env) {
  return createHmac('sha256', secretOf(env)).update(`verify|${norm(email)}|${code}|${exp}`).digest('base64url').slice(0, 32);
}
// The ticket the client keeps between "send" and "check".
export function issueTicket(email, code, { now = Date.now(), env = process.env } = {}) {
  if (!secretOf(env)) return '';
  const exp = now + CODE_TTL;
  return `${exp}.${sign(email, code, exp, env)}`;
}
// → 'ok' | 'expired' | 'wrong' | 'bad'
export function checkTicket(email, code, ticket, { now = Date.now(), env = process.env } = {}) {
  if (!secretOf(env)) return 'bad';
  const m = /^(\d{12,14})\.([A-Za-z0-9_-]{32})$/.exec(String(ticket || ''));
  if (!m || !EMAIL_RE.test(norm(email))) return 'bad';
  const c = String(code || '').replace(/\D/g, '');
  if (c.length !== 6) return 'wrong';
  const exp = Number(m[1]);
  if (now > exp) return 'expired';
  const want = Buffer.from(sign(email, c, exp, env));
  const got = Buffer.from(m[2]);
  return want.length === got.length && timingSafeEqual(want, got) ? 'ok' : 'wrong';
}

// The email carries nothing the caller typed (no name, no agent name): the send endpoint is
// public, so any text in it could be used to put someone else's words in our sender's email.
export function buildCodeEmail({ code }) {
  const subject = `${code} is your Agent Hatchers code`;
  const text = [
    `Your Agent Hatchers code is: ${code}`, '',
    'Type it on the page you came from to meet your agent. It works for 15 minutes.',
    'If you didn’t ask for it, ignore this email.', '',
    `${SENDER}.`
  ].join('\n');
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#f4f1ea">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ea"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:20px">
<tr><td style="padding:32px 32px 8px;font:700 13px/1 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#216bac">Agent Hatchers</td></tr>
<tr><td style="padding:8px 32px 0;font:400 16px/1.6 Arial,Helvetica,sans-serif;color:#4a4a44">Here’s your code to meet your agent:</td></tr>
<tr><td style="padding:18px 32px 0;font:700 36px/1 'Courier New',monospace;letter-spacing:.3em;color:#16150f">${esc(code)}</td></tr>
<tr><td style="padding:22px 32px 32px;font:400 14px/1.6 Arial,Helvetica,sans-serif;color:#8a8a80">Type it on the page you came from. It works for 15 minutes. If you didn’t ask for it, you can ignore this email.</td></tr>
</table>
<p style="max-width:480px;margin:16px auto 0;font:400 12px/1.5 Arial,Helvetica,sans-serif;color:#8a8a80">${esc(SENDER)}. <a href="https://agenthatchers.com/privacy-policy.html" style="color:#8a8a80">Privacy Policy</a></p>
</td></tr></table></body></html>`;
  return { subject, html, text };
}

// Proof that an address was verified, handed to the page on a good check and sent back with
// the session save, so prototype-session records "verified" only when the server said so.
export function verifiedProof(email, env = process.env) {
  if (!secretOf(env)) return '';
  return createHmac('sha256', secretOf(env)).update(`verified|${norm(email)}`).digest('base64url').slice(0, 32);
}
export function checkProof(email, proof, env = process.env) {
  const want = verifiedProof(email, env);
  const got = String(proof || '');
  return !!want && want.length === got.length && timingSafeEqual(Buffer.from(want), Buffer.from(got));
}

// Returns { sent:true } or { sent:false, reason } — never throws.
export async function sendCodeEmail(to, details, { fetchImpl = fetch, env = process.env } = {}) {
  if (!env.RESEND_API_KEY) return { sent: false, reason: 'no RESEND_API_KEY' };
  if (!EMAIL_RE.test(norm(to))) return { sent: false, reason: 'bad address' };
  const { subject, html, text } = buildCodeEmail(details);
  try {
    const r = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.RESEND_API_KEY}` },
      body: JSON.stringify({ from: env.EMAIL_FROM || 'Agent Hatchers <hello@agenthatchers.com>', to: [norm(to)], subject, html, text })
    });
    if (!r.ok) {
      const b = await r.json().catch(() => ({}));
      // 422/400: Resend refused the address itself — the visitor should fix it, not skip the check.
      return { sent: false, badAddress: r.status === 422 || r.status === 400, reason: `Resend ${r.status}: ${String(b.message || '').slice(0, 120)}` };
    }
    return { sent: true };
  } catch (e) { return { sent: false, reason: String(e && e.message || e).slice(0, 120) }; }
}
