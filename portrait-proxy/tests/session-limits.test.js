import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

// The public session save: per-IP limits on prospect emails and Slack pings hold them back
// without losing them. A later save (another connection, or the next day) sends them.
delete process.env.VERCEL;
process.env.BLOB_READ_WRITE_TOKEN = 'x';
process.env.SLACK_BOT_TOKEN = 'xoxb-test';
process.env.RATE_LIMITS = JSON.stringify({ mail: { ip: 1 }, ping: { ip: 1 }, session: { ip: 100, window: 3600 } });

const store = new Map();
mock.module('@vercel/blob', { namedExports: {
  put: async (p, body) => { store.set(p, String(body)); return {}; },
  get: async p => store.has(p) ? { statusCode: 200, stream: new Response(store.get(p)).body } : null,
  list: async () => ({ blobs: [], hasMore: false }),
  del: async () => {},
}});
const sent = [];
mock.module('../lib/agent-email.js', { namedExports: {
  emailKey: e => createHash('sha256').update(String(e).trim().toLowerCase()).digest('hex').slice(0, 32),
  sendAgentEmail: async to => { sent.push(to); return { sent: true }; },
  EMAIL_RE: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  SENDER: 'Agent Hatchers (test)',
}});
const listed = [];
mock.module('../lib/resend-contacts.js', { namedExports: {
  upsertContact: async ({ email }) => { listed.push(email); return { ok: true }; },
  contactUnsubscribed: async () => false,
  markUnsubscribed: async () => ({ ok: true }),
  SEGMENTS: { prototype: 'Prototype leads', booking: 'Booked a call' },
}});
const slack = [];
globalThis.fetch = async (url, init) => { if (String(url).includes('slack')) slack.push(JSON.parse(init.body).text || ''); return new Response('{"ok":true}'); };

const { default: handler } = await import('../api/prototype-session.js');
const save = (ip, sid, email, marketing = { given: true, at: new Date().toISOString(), text: 'Send me occasional tips and updates from Agent Hatchers. Unsubscribe anytime.' }) => new Promise(ok => {
  const res = { h: {}, setHeader(k, v) { this.h[k] = v; }, status(c) { this.c = c; return this; }, json(b) { ok({ c: this.c, b }); }, end() { ok({ c: this.c }); } };
  handler({ method: 'POST', query: {}, headers: { 'x-vercel-forwarded-for': ip, 'content-type': 'text/plain' },
    body: JSON.stringify({ sid, email, marketing, you: 'Jane', company: 'Pipe Pros', step: 3, savedAt: Date.now() }) }, res);
});
const index = sid => JSON.parse(store.get(`sessions-index/${sid}.json`));

test('an email or ping held back by the per-IP limit is retried on a later save, not lost', async () => {
  assert.equal((await save('203.0.113.1', 'aaaaaaaa-1111', 'a@pipepros.com.au')).c, 200);
  assert.deepEqual(sent, ['a@pipepros.com.au']);
  const pingsAfterFirst = slack.length;
  assert.ok(pingsAfterFirst >= 1);

  // same connection, second new address: both limits are used up
  assert.equal((await save('203.0.113.1', 'bbbbbbbb-2222', 'b@pipepros.com.au')).c, 200);
  assert.deepEqual(sent, ['a@pipepros.com.au'], 'held back');
  assert.equal(slack.length, pingsAfterFirst, 'pings held back');
  let b = index('bbbbbbbb-2222');
  assert.equal(b.pinged.contact, false); assert.equal(b.pinged.created, false);
  assert.match(b.mailed.reason, /held back/);
  assert.ok(!listed.includes('b@pipepros.com.au'), 'not listed while held back');

  // a later save from another connection goes through and sends what was held
  assert.equal((await save('198.51.100.7', 'bbbbbbbb-2222', 'b@pipepros.com.au')).c, 200);
  assert.deepEqual(sent, ['a@pipepros.com.au', 'b@pipepros.com.au']);
  assert.ok(listed.includes('b@pipepros.com.au'));
  b = index('bbbbbbbb-2222');
  assert.equal(b.pinged.contact, true); assert.equal(b.pinged.created, true);
  assert.ok(slack.length > pingsAfterFirst);

  // saving again sends nothing new
  const n = sent.length;
  await save('198.51.100.7', 'bbbbbbbb-2222', 'b@pipepros.com.au');
  assert.equal(sent.length, n);
});

// Marketing consent (build 108): the agent link goes either way; only a ticked box joins the list.
test('no tick: agent link sent, not added to the mailing list, refusal recorded', async () => {
  const ip = '192.0.2.50';
  assert.equal((await save(ip, 'cccccccc-3333', 'nobox@pipepros.com.au', { given: false, at: '', text: 'Send me occasional tips and updates from Agent Hatchers. Unsubscribe anytime.' })).c, 200);
  assert.ok(sent.includes('nobox@pipepros.com.au'), 'agent link still sent');
  assert.ok(!listed.includes('nobox@pipepros.com.au'), 'not on the list');
  const c = index('cccccccc-3333');
  assert.equal(c.consent.given, false); assert.equal(c.listed.ok, false);
  const rec = [...store.entries()].find(([k, v]) => k.startsWith('sessions-consent/') && v.includes('nobox@'));
  assert.ok(rec, 'consent decision kept per address'); assert.equal(JSON.parse(rec[1]).given, false);
});
test('old pages that never asked (no marketing field) are treated as no consent', async () => {
  assert.equal((await save('192.0.2.51', 'dddddddd-4444', 'old@pipepros.com.au', null)).c, 200);
  assert.ok(!listed.includes('old@pipepros.com.au'));
});
test('tick: listed, with the wording and time kept as the consent record', async () => {
  const at = new Date(Date.now() - 60000).toISOString();
  const text = 'Send me occasional tips and updates from Agent Hatchers. Unsubscribe anytime.';
  assert.equal((await save('192.0.2.52', 'eeeeeeee-5555', 'yes@pipepros.com.au', { given: true, at, text })).c, 200);
  assert.ok(listed.includes('yes@pipepros.com.au'));
  const c = index('eeeeeeee-5555').consent;
  assert.equal(c.given, true); assert.equal(c.at, at); assert.equal(c.text, text); assert.ok(c.recordedAt);
});
