// POST /api/prototype-verify — the hatch screen's email check.
//   { op:'send',  email }                    → emails a 6-digit code → { ok:true, ticket }
//   { op:'check', email, code, ticket }      → { ok:true, proof } when the code matches
// Per-address limits on top of the per-IP guard: 5 codes an hour, 30 s between codes, and 6
// guesses per code. Counters are atomic (`count` adds first, then we compare), so parallel
// requests can't slip past a limit by all reading the old number.
import { EMAIL_RE, emailKey } from './agent-email.js';
import { newCode, issueTicket, checkTicket, sendCodeEmail, verifiedProof, CODE_TTL } from './email-verify.js';

const HOUR = 60 * 60 * 1000;
export const LIMITS = { sendsPerHour: 5, gapMs: 30 * 1000, triesPerCode: 6 };
const clean = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const TICKET_RE = /^\d{12,14}\.[A-Za-z0-9_-]{32}$/;

// `count(key, ttlSec)` → the key's new total (atomic increment).
export function createVerifyHandler({ count, send = sendCodeEmail, env = process.env, now = () => Date.now() }) {
  return async function verify(body) {
    const op = body && body.op;
    const email = clean(body && body.email, 120).toLowerCase();
    if (!EMAIL_RE.test(email)) return [400, { ok: false, error: 'bad-email' }];
    const key = emailKey(email);
    if (op === 'send') {
      const t = now();
      const gapWin = Math.floor(t / LIMITS.gapMs);
      if (await count(`vgap:${key}:${gapWin}`, LIMITS.gapMs / 1000 + 5) > 1)
        return [429, { ok: false, error: 'too-soon', retryIn: Math.ceil(((gapWin + 1) * LIMITS.gapMs - t) / 1000) }];
      if (await count(`vsend:${key}:${Math.floor(t / HOUR)}`, HOUR / 1000 + 60) > LIMITS.sendsPerHour)
        return [429, { ok: false, error: 'too-many' }];
      const code = newCode();
      const ticket = issueTicket(email, code, { now: t, env });
      if (!ticket) return [503, { ok: false, error: 'not-configured' }];
      const r = await send(email, { code }, { env });
      if (!r.sent) return r.badAddress ? [422, { ok: false, error: 'bad-email' }] : [503, { ok: false, error: 'send-failed', reason: r.reason }];
      return [200, { ok: true, ticket }];
    }
    if (op === 'check') {
      const ticket = clean(body.ticket, 64);
      if (!TICKET_RE.test(ticket)) return [400, { ok: false, error: 'bad' }];
      const n = await count(`vtry:${key}:${ticket.slice(-16)}`, CODE_TTL / 1000 + 60);
      if (n > LIMITS.triesPerCode) return [429, { ok: false, error: 'too-many-tries' }];
      const verdict = checkTicket(email, body.code, ticket, { now: now(), env });
      if (verdict === 'ok') return [200, { ok: true, proof: verifiedProof(email, env) }];
      return [verdict === 'bad' ? 400 : 401, { ok: false, error: verdict, triesLeft: Math.max(0, LIMITS.triesPerCode - n) }];
    }
    return [400, { ok: false, error: 'bad-op' }];
  };
}
