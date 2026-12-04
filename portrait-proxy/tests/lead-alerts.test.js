import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { testTrafficReason, anonSummaryText } from '../lib/lead-alerts.js';

test('skip-list catches our test traffic', () => {
  for (const email of ['noah@agenthatchers.com', 'x@mail.agenthatchers.com', 'bot@mailinator.com', 'test@pipepros.com.au', 'QA@gmail.com'])
    assert.ok(testTrafficReason({ email }, {}), email);
  for (const company of ['QA probe 3', 'Test Co', 'acme-test', 'Probe Ltd', 'Demo Company Pty'])
    assert.ok(testTrafficReason({ company }, {}), company);
});
test('skip-list leaves real prospects alone', () => {
  for (const v of [{ email: 'jane@pipepros.com.au', company: 'Pipe Pros' }, { email: 'tester@cafe.com' }, { email: 'latest@x.com' },
    { company: 'Aquatic Centre' }, { company: 'Contest Events' }, { company: 'Demo Day Bakery' }, { ip: '203.0.113.7' }])
    assert.equal(testTrafficReason(v, {}), '', JSON.stringify(v));
});
test('ALERT_SKIP_LIST env adds entries', () => {
  const env = { ALERT_SKIP_LIST: 'ip:203.0.113.7, company:Sandbox, @example.org' };
  assert.equal(testTrafficReason({ ip: '203.0.113.7' }, env), 'ip 203.0.113.7');
  assert.ok(testTrafficReason({ company: 'My Sandbox' }, env));
  assert.ok(testTrafficReason({ email: 'a@example.org' }, env));
  assert.ok(testTrafficReason({ email: 'qa@x.com' }, env), 'built-ins still apply');
});
test('daily summary groups by industry', () => {
  assert.equal(anonSummaryText([]), '');
  const t = anonSummaryText([{ industry: 'Hospitality' }, { industry: 'hospitality' }, { industry: 'Travel' }, {}]);
  assert.match(t, /4 anonymous hatches/);
  assert.match(t, /2 hospitality, 1 industry not given, 1 travel/);
});

test('endpoint: #leads only for contacts and named shares; anon hatches go to the digest', async () => {
  const store = new Map();
  mock.module('@vercel/blob', { namedExports: {
    put: async (p, body) => { store.set(p, String(body)); return {}; },
    get: async p => store.has(p) ? { statusCode: 200, stream: new Response(store.get(p)).body } : null,
    list: async ({ prefix }) => ({ blobs: [...store.keys()].filter(k => k.startsWith(prefix)).map(pathname => ({ pathname })), hasMore: false }),
    del: async ps => [].concat(ps).forEach(p => store.delete(p))
  }});
  Object.assign(process.env, { SESSIONS_KEY: 'secret', BLOB_READ_WRITE_TOKEN: 'x', SLACK_BOT_TOKEN: 's', CRON_SECRET: 'cron' });
  delete process.env.RESEND_API_KEY;
  const posts = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => { if (String(url).includes('slack.com')) posts.push(JSON.parse(opts.body)); return new Response('{}'); };
  const { default: handler } = await import('../api/prototype-session.js?t=' + Date.now());
  const call = async (method, query, body, headers = {}) => {
    let out = {};
    const res = { setHeader() {}, status(c) { out.code = c; return res; }, json(j) { out.json = j; return res; }, end() { return res; } };
    await handler({ method, query, body, headers: { origin: 'https://agenthatchers.com', 'x-forwarded-for': '198.51.100.9', ...headers }, socket: {} }, res);
    return out;
  };
  const snap = (sid, extra) => ({ sid, step: 4, company: 'Harbour Hotel', industry: 'Hospitality', name: 'Bell', ...extra });
  try {
    await call('POST', {}, snap('anon0001-aaaa'));
    await call('POST', {}, snap('anon0002-bbbb', { industry: 'Travel', company: 'Wander' }));
    await call('POST', {}, snap('test0001-cccc', { company: 'QA probe 7' }));
    assert.equal(posts.length, 0, 'no per-hatch alerts');
    assert.ok(store.has('prototype-anon/anon0001-aaaa.json'));
    assert.ok(!store.has('prototype-anon/test0001-cccc.json'), 'test traffic not counted');

    await call('POST', {}, snap('anon0001-aaaa', { you: 'Jane', email: 'jane@harbourhotel.com.au' }));
    assert.equal(posts.length, 1);
    assert.equal(posts[0].channel, 'C0B7G0GT0G3');
    assert.match(posts[0].text, /Jane from Harbour Hotel left their details/);
    assert.ok(!store.has('prototype-anon/anon0001-aaaa.json'), 'left their email → out of the anon digest');

    await call('POST', {}, snap('qa000001-dddd', { you: 'Noah', email: 'noah@agenthatchers.com' }));
    assert.equal(posts.length, 1, 'our own email does not alert');
    assert.match(store.get('sessions-index/qa000001-dddd.json'), /"testTraffic":"email noah@agenthatchers.com"/);

    // share views: named prospect pings #leads, anonymous one doesn't
    const idx = JSON.parse(store.get('sessions-index/anon0001-aaaa.json'));
    idx.share = { token: 'A'.repeat(24) }; store.set('sessions-index/anon0001-aaaa.json', JSON.stringify(idx));
    store.set(`sessions-share/${'A'.repeat(24)}.json`, JSON.stringify({ sid: 'anon0001-aaaa' }));
    const idx2 = JSON.parse(store.get('sessions-index/anon0002-bbbb.json'));
    idx2.share = { token: 'B'.repeat(24) }; store.set('sessions-index/anon0002-bbbb.json', JSON.stringify(idx2));
    store.set(`sessions-share/${'B'.repeat(24)}.json`, JSON.stringify({ sid: 'anon0002-bbbb' }));
    assert.equal((await call('GET', { share: 'A'.repeat(24) })).code, 200);
    assert.equal((await call('GET', { share: 'B'.repeat(24) })).code, 200);
    assert.equal(posts.length, 2);
    assert.equal(posts[1].channel, 'C0B7G0GT0G3');
    assert.match(posts[1].text, /Jane opened the shared prototype for \*Harbour Hotel\*/);

    // digest
    assert.equal((await call('GET', { digest: '1' })).code, 401);
    const d = await call('GET', { digest: '1' }, null, { authorization: 'Bearer cron' });
    assert.deepEqual(d.json, { ok: true, count: 1, posted: true });
    assert.equal(posts[2].channel, 'C0B7G0GT0G3');
    assert.match(posts[2].text, /1 anonymous hatch in the prototype in the last day \(no email left\): 1 travel/);
    assert.ok(![...store.keys()].some(k => k.startsWith('prototype-anon/')), 'digest clears the queue');
    console.log('\n--- sample Slack payloads ---\n' + posts.map(p => JSON.stringify(p, null, 2)).join('\n'));
  } finally { globalThis.fetch = realFetch; }
});
