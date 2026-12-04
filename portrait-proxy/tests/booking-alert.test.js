// Booking → #leads alert. Every fetch is stubbed: nothing here reaches Slack or Resend.
import test from 'node:test';
import assert from 'node:assert/strict';
import { bookingAlertText, calculatorRows } from '../lib/booking-alert.js';

Object.assign(process.env, { RESEND_API_KEY: 'k', SLACK_BOT_TOKEN: 'xoxb-fake', BOOKING_SLACK_ALERTS: '1', SLACK_LEADS_CHANNEL: 'CTEST' });
const slack = [];
globalThis.fetch = async (url, init = {}) => {
  if (String(url).includes('slack.com')) { slack.push({ url: String(url), auth: init.headers.Authorization, body: JSON.parse(init.body) }); return new Response('{"ok":true}'); }
  return new Response(String(url).endsWith('/segments') && !init.method ? '{"data":[{"id":"s1","name":"Booked a call"}]}' : '{"id":"c"}');
};
const { default: lead } = await import('../api/lead.js');
const call = body => new Promise(ok => { const res = { setHeader() {}, status(c) { this.c = c; return this; }, json(b) { ok({ c: this.c, b }); }, end() { ok({ c: this.c }); } }; lead({ method: 'POST', headers: { origin: 'https://agenthatchers.com' }, body: JSON.stringify(body) }, res); });

test('booking with calculator values: they appear in the Slack payload', async () => {
  slack.length = 0;
  const r = await call({ name: 'Samantha', email: 'samantha@example-law.com.au', urgency: 'Within 3 months', source: 'hero',
    calc: { threeYearValue: 184500, hoursPerYear: 1230, costPerYear: '61500', processes: ['Client intake', 'Invoice chasing'] } });
  assert.equal(r.c, 200);
  assert.equal(slack.length, 1);
  const { body, auth } = slack[0];
  assert.equal(auth, 'Bearer xoxb-fake');
  assert.equal(body.channel, 'CTEST', 'test bookings never go to the real #leads');
  assert.match(body.text, /Samantha/);
  assert.match(body.text, /Urgency:\* Within 3 months/);
  assert.match(body.text, /Calculator Results/);
  assert.match(body.text, /3-Year Value: \$184,500/);
  assert.match(body.text, /Hours\/Year: 1,230 hrs/);
  assert.match(body.text, /Cost\/Year: \$61,500/);
  assert.match(body.text, /Processes: Client intake, Invoice chasing/);
});

test('booking without the calculator: no calculator block, no blank labels', async () => {
  slack.length = 0;
  await call({ name: 'G', email: 'g@example-co.com', urgency: 'ASAP', source: 'nav' });
  assert.equal(slack.length, 1);
  const { text } = slack[0].body;
  assert.match(text, /New Booking Request/);
  assert.doesNotMatch(text, /Calculator|3-Year|Hours\/Year|Cost\/Year|Processes/);
});

test('partial or empty calculator values only show what is there', () => {
  assert.deepEqual(calculatorRows({ hoursPerYear: 40, costPerYear: '', processes: [] }), [['Hours/Year', '40 hrs']]);
  assert.deepEqual(calculatorRows({}), []);
  assert.doesNotMatch(bookingAlertText({ name: 'A', email: 'a@b.co', calc: { threeYearValue: null } }), /Calculator/);
});

test('our own test bookings and the off switch post nothing', async () => {
  slack.length = 0;
  await call({ name: 'QA', email: 'ah-qa@mailinator.com' });
  assert.equal(slack.length, 0, 'skip-list traffic');
  process.env.BOOKING_SLACK_ALERTS = '';
  await call({ name: 'Real', email: 'real@example-co.com' });
  assert.equal(slack.length, 0, 'alerts off until BOOKING_SLACK_ALERTS=1');
  process.env.BOOKING_SLACK_ALERTS = '1';
});
