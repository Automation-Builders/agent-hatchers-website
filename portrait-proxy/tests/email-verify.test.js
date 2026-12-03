import { test } from 'node:test';
import assert from 'node:assert/strict';
import { issueTicket, checkTicket, buildCodeEmail, newCode, CODE_TTL, verifiedProof, checkProof, sendCodeEmail } from '../lib/email-verify.js';
import { createVerifyHandler, LIMITS } from '../lib/verify-handler.js';

const env = { VERIFY_SECRET: 's3cret', RESEND_API_KEY: 'k' };
// Atomic counter stand-in, like guard.bump.
const counter = () => { const m = new Map(); return async key => { const n = (m.get(key) || 0) + 1; m.set(key, n); return n; }; };

test('codes are six digits', () => { for (let i = 0; i < 50; i++) assert.match(newCode(), /^\d{6}$/); });

test('ticket accepts the right code, case-insensitive email, and rejects the rest', () => {
  const t = issueTicket('Ann@Example.com', '123456', { now: 1e12, env });
  assert.equal(checkTicket('ann@example.com', '123456', t, { now: 1e12 + 1000, env }), 'ok');
  assert.equal(checkTicket('ann@example.com', '123 456', t, { now: 1e12 + 1000, env }), 'ok');
  assert.equal(checkTicket('ann@example.com', '654321', t, { now: 1e12 + 1000, env }), 'wrong');
  assert.equal(checkTicket('bob@example.com', '123456', t, { now: 1e12 + 1000, env }), 'wrong');
  assert.equal(checkTicket('ann@example.com', '123456', t, { now: 1e12 + CODE_TTL + 1, env }), 'expired');
  assert.equal(checkTicket('ann@example.com', '123456', 'junk', { now: 1e12, env }), 'bad');
  assert.equal(checkTicket('ann@example.com', '123456', t, { now: 1e12, env: { VERIFY_SECRET: 'other' } }), 'wrong');
});

test('no secret → no ticket, no proof', () => {
  assert.equal(issueTicket('a@b.co', '111111', { env: {} }), '');
  assert.equal(checkProof('a@b.co', '', {}), false);
});

test('email carries the code and nothing the caller typed', () => {
  const { subject, html, text } = buildCodeEmail({ code: '042042', you: 'Click evil.example', agentName: 'Pay now' });
  assert.match(subject, /042042/); assert.match(text, /042042/); assert.match(html, /042042/);
  assert.ok(!/evil|Pay now/.test(html + text));
});

test('proof is per address and needs the secret', () => {
  const p = verifiedProof('Ann@example.com', env);
  assert.ok(checkProof('ann@example.com', p, env));
  assert.ok(!checkProof('bob@example.com', p, env));
  assert.ok(!checkProof('ann@example.com', 'x'.repeat(32), env));
});

test('Resend refusing the address is a bad address, not a send failure', async () => {
  const r = await sendCodeEmail('a@b.co', { code: '111111' }, { env, fetchImpl: async () => ({ ok: false, status: 422, json: async () => ({ message: 'Invalid `to` field' }) }) });
  assert.equal(r.sent, false); assert.equal(r.badAddress, true);
  const r5 = await sendCodeEmail('a@b.co', { code: '111111' }, { env, fetchImpl: async () => ({ ok: false, status: 500, json: async () => ({}) }) });
  assert.equal(r5.badAddress, false);
});

test('handler: send then check round trip returns a proof', async () => {
  let sent = null; let t = 1e12;
  const h = createVerifyHandler({ count: counter(), env, now: () => t, send: async (to, d) => { sent = { to, ...d }; return { sent: true }; } });
  const [s1, r1] = await h({ op: 'send', email: 'ann@example.com' });
  assert.equal(s1, 200); assert.ok(r1.ticket); assert.equal(sent.to, 'ann@example.com');
  const wrong = sent.code === '000000' ? '111111' : '000000';
  const [s2, r2] = await h({ op: 'check', email: 'ann@example.com', code: wrong, ticket: r1.ticket });
  assert.equal(s2, 401); assert.equal(r2.triesLeft, LIMITS.triesPerCode - 1);
  const [s3, r3] = await h({ op: 'check', email: 'ann@example.com', code: sent.code, ticket: r1.ticket });
  assert.equal(s3, 200); assert.ok(checkProof('ann@example.com', r3.proof, env));
});

test('handler: rate limits sends and guesses, parallel guesses included', async () => {
  let t = 1e12; let code = '';
  const h = createVerifyHandler({ count: counter(), env, now: () => t, send: async (to, d) => { code = d.code; return { sent: true }; } });
  const [, first] = await h({ op: 'send', email: 'a@b.co' });
  assert.equal((await h({ op: 'send', email: 'a@b.co' }))[1].error, 'too-soon');
  for (let i = 1; i < LIMITS.sendsPerHour; i++) { t += LIMITS.gapMs; assert.equal((await h({ op: 'send', email: 'a@b.co' }))[0], 200); }
  t += LIMITS.gapMs; assert.equal((await h({ op: 'send', email: 'a@b.co' }))[1].error, 'too-many');
  const wrong = code === '999999' ? '999998' : '999999';
  const results = await Promise.all(Array.from({ length: 20 }, () => h({ op: 'check', email: 'a@b.co', code: wrong, ticket: first.ticket })));
  assert.equal(results.filter(([s]) => s === 401).length, LIMITS.triesPerCode, 'only 6 guesses are judged');
  assert.equal((await h({ op: 'check', email: 'a@b.co', code, ticket: first.ticket }))[0], 429);
});

test('handler: bad email, refused address, failed send, junk ticket', async () => {
  const mk = r => createVerifyHandler({ count: counter(), env, send: async () => r });
  assert.equal((await mk({ sent: true })({ op: 'send', email: 'nope' }))[0], 400);
  assert.deepEqual(await mk({ sent: false, badAddress: true })({ op: 'send', email: 'a@b.co' }), [422, { ok: false, error: 'bad-email' }]);
  assert.equal((await mk({ sent: false, reason: 'x' })({ op: 'send', email: 'a@b.co' }))[0], 503);
  assert.equal((await mk({ sent: true })({ op: 'check', email: 'a@b.co', code: '123456', ticket: '../../x' }))[0], 400);
});
