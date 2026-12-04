import test from 'node:test';
import assert from 'node:assert/strict';
import { readConsent, appendConsent } from '../lib/marketing-consent.js';

const now = Date.parse('2026-12-04T01:00:00Z');
test('only an explicit true is consent', () => {
  for (const raw of [null, undefined, 'yes', {}, { given: 'true' }, { given: 1 }]) assert.equal(readConsent(raw, now).given, false);
  assert.equal(readConsent({ given: true, at: '2026-12-04T00:59:00Z', text: 'x' }, now).given, true);
});
test('keeps the browser time when sane, else ours; no time without consent', () => {
  assert.equal(readConsent({ given: true, at: '2026-12-04T00:59:00Z' }, now).at, '2026-12-04T00:59:00.000Z');
  assert.equal(readConsent({ given: true, at: '1999-01-01' }, now).at, '2026-12-04T01:00:00.000Z');
  assert.equal(readConsent({ given: true }, now).at, '2026-12-04T01:00:00.000Z');
  assert.equal(readConsent({ given: false, at: '2026-12-04T00:59:00Z' }, now).at, '');
});
test('wording is kept, trimmed and capped', () => {
  assert.equal(readConsent({ given: true, text: '  Send me  tips. ' }, now).text, 'Send me tips.');
  assert.equal(readConsent({ given: true, text: 'a'.repeat(999) }, now).text.length, 300);
});
test('history appends, latest on top', () => {
  const a = appendConsent(null, { given: false, at: '' });
  const b = appendConsent(a, { given: true, at: 't' });
  assert.equal(b.given, true); assert.equal(b.history.length, 2);
});
