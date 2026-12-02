import test, { mock } from 'node:test';
import assert from 'node:assert/strict';

// The sessions key is accepted only in the `x-sessions-key` header. A `?key=` in the URL is
// refused, because URLs end up in request logs, proxies and browser history.
delete process.env.VERCEL;
process.env.BLOB_READ_WRITE_TOKEN = 'x';
process.env.SESSIONS_KEY = 'a-long-test-sessions-key-0123456789';

mock.module('@vercel/blob', { namedExports: {
  put: async () => ({}),
  get: async () => null,
  list: async () => ({ blobs: [], hasMore: false }),
  del: async () => {},
}});
globalThis.fetch = async () => new Response('{"ok":true}');

const { default: handler } = await import('../api/prototype-session.js');
const call = (method, query, headers = {}) => new Promise(ok => {
  const res = { setHeader() {}, status(c) { this.c = c; return this; }, json(b) { ok({ c: this.c, b }); }, end() { ok({ c: this.c }); } };
  handler({ method, query, headers: { 'x-vercel-forwarded-for': '203.0.113.9', ...headers } }, res);
});
const KEY = process.env.SESSIONS_KEY;

test('the right key in the header lists sessions', async () => {
  const r = await call('GET', {}, { 'x-sessions-key': KEY });
  assert.equal(r.c, 200);
  assert.ok(Array.isArray(r.b.sessions));
});

test('a key in the URL is refused, even the right one', async () => {
  for (const method of ['GET', 'DELETE', 'PUT', 'PATCH']) {
    const r = await call(method, { key: KEY, sid: 'aaaaaaaa-1111', by: 'Naresh' });
    assert.equal(r.c, 400, method);
    assert.match(r.b.error, /header/);
  }
});

test('a wrong, missing or partial key in the header is refused', async () => {
  for (const key of ['wrong', '', KEY.slice(0, -1), KEY + 'x']) {
    const r = await call('GET', {}, key ? { 'x-sessions-key': key } : {});
    assert.equal(r.c, 401, JSON.stringify(key));
  }
  for (const method of ['DELETE', 'PUT', 'PATCH']) {
    assert.equal((await call(method, { sid: 'aaaaaaaa-1111', by: 'Naresh' }, { 'x-sessions-key': 'wrong' })).c, 401, method);
  }
});

test('a public share link still needs no key', async () => {
  // No such share exists in the empty store: 404, not 401, so the key check is not in its way.
  assert.equal((await call('GET', { share: 'A'.repeat(24) })).c, 404);
});
