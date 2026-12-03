// Vercel serverless function: email verification for the prototype's hatch screen.
// See lib/verify-handler.js for the contract. Needs RESEND_API_KEY (agenthatchers.com verified
// in Resend) and a secret (VERIFY_SECRET, else UNSUB_SECRET / SESSIONS_KEY). Counters use the
// guard's store (Upstash via KV_REST_API_URL / KV_REST_API_TOKEN, else instance memory).
import { applyCors, guard, bump } from '../lib/guard.js';
import { createVerifyHandler } from '../lib/verify-handler.js';

const verify = createVerifyHandler({ count: (key, ttl) => bump(key, ttl) });

export default async function handler(req, res) {
  applyCors(req, res);
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
  body = body && typeof body === 'object' ? body : {};
  if (!(await guard(req, res, body.op === 'check' ? 'verifyCheck' : 'verifySend'))) return;
  res.setHeader('Cache-Control', 'no-store');
  try {
    const [status, out] = await verify(body);
    res.status(status).json(out);
  } catch (e) {
    res.status(502).json({ ok: false, error: 'server', reason: String(e && e.message || e).slice(0, 120) });
  }
}
