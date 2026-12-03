// One guard for every public endpoint of the portrait proxy.
//
// The playground page calls these functions straight from the browser, and the repo is public,
// so anyone can call them with curl. CORS only tells browsers which sites may read the answer;
// it never refuses a request. This module is what actually refuses one: it counts calls per
// visitor, per IP and (for the paid endpoints) an estimated global spend per day, and answers
// 429 BEFORE the endpoint calls OpenRouter, Resend, Slack or Blob.
//
//   import { applyCors, guard } from '../lib/guard.js';
//   applyCors(req, res);                        // headers only, as before
//   if (!(await guard(req, res, 'portrait'))) return;   // 429 / 503 already sent
//
// Who is counted
//   ip       the caller's address as Vercel reports it (IPv6 grouped by /64, which one person
//            usually holds whole). This is the key a script cannot change cheaply.
//   visitor  the page's random id from localStorage, sent as `x-ah-visitor`. A script can send
//            any value, so a visitor id only ever makes the limits TIGHTER: both the visitor and
//            the IP count, and either one over its limit refuses. A call without the header is
//            counted with the IP as its visitor, so curl gets the per-visitor limit per address.
//            Once the playground verifies an email, use a hash of the verified email here
//            instead of the localStorage id (see `subjectOf`), and the limits keep their meaning.
//   staff    a signed pass in `x-ah-pass`, minted on the sessions page with the SESSIONS_KEY
//            (`mintStaffPass`, 30 days for a team browser or 12 hours for a demo on someone
//            else's computer). Signed with STAFF_PASS_SECRET only; rotating it revokes every pass.
//            Staff are not limited and not counted against the daily cap; the spending cap on
//            the OpenRouter key still applies to everyone.
//
// Counters live in Upstash Redis (Vercel Marketplace), read through its REST API with plain
// fetch, so there is no new dependency. Locally and in tests (no VERCEL env) an in-memory map
// stands in. With no store connected yet, or if the store fails at run time, counting falls
// back to each function instance's memory. A failing store tells Slack (once an hour per
// instance); a store that was never connected is only logged, because every cold start is a new
// instance and would post again. That
// still stops a plain script hammering a warm function, but parallel or spread-out calls can
// slip past, so the spending cap on the OpenRouter key is what bounds the money until Upstash
// is connected. Connecting it needs no redeploy of this code to take effect beyond env vars.
// Slack is also told when the day's estimated spend passes 80% and 100% of the cap.
//
// Limits are per day (Australian Eastern time) unless a class sets `window` (seconds). Override
// any number without a code change with RATE_LIMITS, e.g. RATE_LIMITS='{"portrait":{"visitor":120}}',
// the global cap with DAILY_SPEND_CAP_CENTS and the per-IP spend with IP_SPEND_CAP_CENTS.
import { createHmac, timingSafeEqual } from 'node:crypto';

export const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ||
  'https://agenthatchers.com,https://www.agenthatchers.com,http://localhost:8799')
  .split(',').map(s => s.trim()).filter(Boolean);
// The website's own Vercel previews (agent-hatchers-website-git-<branch>-agenthatchers.vercel.app
// and the per-commit agent-hatchers-website-<hash>-agenthatchers.vercel.app), so a preview of a
// page change can use the real AI. CORS only decides which pages may READ the answer; the guard
// below counts these calls like any other, so allowing them costs nothing in protection.
// Override with ALLOWED_ORIGIN_PATTERN (a regular expression), or set it to "none".
const ORIGIN_PATTERN = (() => {
  const raw = process.env.ALLOWED_ORIGIN_PATTERN;
  if (raw === 'none') return null;
  try { return new RegExp(raw || '^https://agent-hatchers-website-[a-z0-9-]+-agenthatchers\\.vercel\\.app$'); } catch { return null; }
})();
export const originAllowed = origin => !!origin && (ALLOWED_ORIGINS.includes(origin) || !!(ORIGIN_PATTERN && ORIGIN_PATTERN.test(origin)));

// `cents` is an estimate of what one call costs us on OpenRouter, used only for the global cap.
// A portrait is one image (~1,290 output tokens on the default image model, about 8 US cents);
// a team call is research with web search plus design; chat and profile are small text calls.
// One full hatch is up to ~29 portraits (3 designs, then the marketplace and other profiles are
// re-dressed in the chosen look), and a kept look edit redraws the marketplace again, so the
// portrait numbers are sized for a visitor who uses all three hatches and all three edits.
export const DEFAULT_LIMITS = {
  portrait: { visitor: 180, ip: 400, cents: 8, paid: true },   // ip: two full visitors on one office network
  team:     { visitor: 10,  ip: 30,  cents: 4, paid: true },
  profile:  { visitor: 6,   ip: 15,  cents: 2, paid: true },
  chat:     { visitor: 150, ip: 300, cents: 1, paid: true },   // 5 free turns per thread, 20+ threads
  brand:    { visitor: 10,  ip: 30 },
  session:  { ip: 1200, window: 3600 },  // the page saves at most once every 12 s per tab
  ping:     { ip: 30 },                   // Slack milestone pings from session saves
  mail:     { ip: 10 },                   // prospect emails + mailing-list adds from session saves
  lead:     { ip: 5 },
  handoff:  { ip: 20 },
  verifySend:  { ip: 15 },                // email-verification codes sent (each address also has its own limit)
  verifyCheck: { ip: 80 },                // code guesses (each code also has its own limit)
};
const DEFAULT_CAP_CENTS = 5000;           // US$50 a day across all paid endpoints
// One IP can spend at most this much a day, so a single address can't use up the shared cap for
// every prospect. Sized for two visitors on one network (colleagues in one office) who each use
// every free hatch, edit, profile and chat; at 1500 the second colleague was cut off partway.
const DEFAULT_IP_CAP_CENTS = 3000;
// "A day" runs midnight to midnight Australian Eastern Standard Time (UTC+10), where our
// prospects are, not UTC, which would reset at 10-11am Sydney time.
const DAY_OFFSET_MS = 10 * 3600000;

const MESSAGES = {
  visitor: 'You’ve reached today’s free limit for the playground. Sign up to keep going, or come back tomorrow.',
  ip: 'You’ve reached today’s free limit for the playground. Sign up to keep going, or come back tomorrow.',
  daily: 'The playground is very busy today, so free designs are paused until tomorrow. Sign up to keep going.',
};

function limits() {
  let over = {};
  try { over = JSON.parse(process.env.RATE_LIMITS || '{}') || {}; } catch { over = {}; }
  const out = {};
  for (const [k, v] of Object.entries(DEFAULT_LIMITS)) out[k] = { ...v, ...(over[k] && typeof over[k] === 'object' ? over[k] : {}) };
  return out;
}
const centsEnv = (name, dflt) => {
  const n = Number(process.env[name]);
  return process.env[name] !== undefined && process.env[name] !== '' && Number.isFinite(n) && n >= 0 ? n : dflt;
};
const capCents = () => centsEnv('DAILY_SPEND_CAP_CENTS', DEFAULT_CAP_CENTS);
const ipCapCents = () => centsEnv('IP_SPEND_CAP_CENTS', DEFAULT_IP_CAP_CENTS);

// ---------- CORS (headers only; the guard below is what refuses) ----------
export function applyCors(req, res, methods = 'POST,OPTIONS', extraHeaders = '') {
  const origin = (req && req.headers && req.headers.origin) || '';
  const allow = ALLOWED_ORIGINS.includes('*') ? '*' : (originAllowed(origin) ? origin : ALLOWED_ORIGINS[0]);
  res.setHeader('Access-Control-Allow-Origin', allow);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', methods);
  res.setHeader('Access-Control-Allow-Headers', ['content-type', 'x-ah-visitor', 'x-ah-pass', extraHeaders].filter(Boolean).join(','));
  res.setHeader('Access-Control-Expose-Headers', 'retry-after');
}

// ---------- who is calling ----------
const header = (req, name) => {
  const v = req && req.headers ? req.headers[name] : '';
  return String(Array.isArray(v) ? v[0] : (v || '')).trim();
};
// Vercel sets these from the connection and overwrites what the client sent.
export function clientIp(req) {
  const raw = header(req, 'x-vercel-forwarded-for') || header(req, 'x-real-ip') ||
    header(req, 'x-forwarded-for') || String((req && req.socket && req.socket.remoteAddress) || '');
  const ip = raw.split(',')[0].trim().slice(0, 64);
  if (!ip) return 'unknown';
  if (ip.includes(':') && !/^::ffff:\d+\.\d+\.\d+\.\d+$/i.test(ip)) return ipv6Prefix(ip);
  return ip.replace(/^::ffff:/i, '');
}
// First four groups of an IPv6 address (its /64), expanded so '2001:db8::1' and '2001:db8:0:0::2' match.
function ipv6Prefix(ip) {
  const bare = ip.replace(/^\[|\]$/g, '').split('%')[0].toLowerCase();
  const [head, tail = ''] = bare.split('::');
  const h = head ? head.split(':') : [];
  const t = bare.includes('::') ? (tail ? tail.split(':') : []) : [];
  const groups = bare.includes('::') ? [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill('0'), ...t] : h;
  return groups.slice(0, 4).map(g => (g || '0').replace(/^0+(?=.)/, '')).join(':') + '::/64';
}
const VISITOR_RE = /^[A-Za-z0-9_-]{8,64}$/;
// The thing a person is counted as. Today: the page's localStorage id. Later: a hash of the
// visitor's verified email, which a script can't mint for free.
export function subjectOf(req) {
  const v = header(req, 'x-ah-visitor');
  return VISITOR_RE.test(v) ? 'v:' + v : 'ip:' + clientIp(req);
}

// ---------- staff pass ----------
const PASS_HOURS = 30 * 24;
// Its own secret, never SESSIONS_KEY (a shared key the whole team types). Without it no pass is
// minted or accepted, and the limits apply to everyone, team included.
const passSecret = () => {
  const s = process.env.STAFF_PASS_SECRET || '';
  return s.length >= 32 ? s : '';
};
const sign = (secret, data) => createHmac('sha256', secret).update('ah-staff-pass:' + data).digest('base64url');
// `v1.<payload>.<sig>`, payload = base64url JSON { n: name, exp: ms }. Rotating
// STAFF_PASS_SECRET revokes every pass at once.
export function mintStaffPass(name, now = Date.now(), hours = PASS_HOURS) {
  const secret = passSecret();
  if (!secret) return null;
  const h = Math.max(1, Math.min(PASS_HOURS, Number(hours) || PASS_HOURS));
  const exp = now + h * 3600000;
  const payload = Buffer.from(JSON.stringify({ n: String(name || '').slice(0, 40), exp })).toString('base64url');
  return { pass: `v1.${payload}.${sign(secret, payload)}`, exp };
}
export function verifyStaffPass(token, now = Date.now()) {
  const secret = passSecret();
  const m = /^v1\.([A-Za-z0-9_-]{8,200})\.([A-Za-z0-9_-]{43})$/.exec(String(token || ''));
  if (!secret || !m) return null;
  const want = Buffer.from(sign(secret, m[1])), got = Buffer.from(m[2]);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  let p = null;
  try { p = JSON.parse(Buffer.from(m[1], 'base64url').toString('utf8')); } catch { return null; }
  if (!p || !(Number(p.exp) > now)) return null;
  return { name: String(p.n || ''), exp: Number(p.exp) };
}

// ---------- counter store ----------
const memory = new Map();   // key → { n, until }
export function _resetMemory() { memory.clear(); }
function storeConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  if (url && token) return { url: url.replace(/\/+$/, ''), token };
  return { memory: true, unconfigured: !!process.env.VERCEL };
}
// Add `by` to each key (creating it with its TTL first) and return the new totals, in order.
async function incr(store, items, now) {
  if (store.memory) {
    return items.map(({ key, by, ttl }) => {
      let e = memory.get(key);
      if (!e || e.until <= now) { e = { n: 0, until: now + ttl * 1000 }; memory.set(key, e); }
      e.n += by;
      return e.n;
    });
  }
  const cmds = items.flatMap(({ key, by, ttl }) => [['SET', key, '0', 'EX', String(ttl), 'NX'], ['INCRBY', key, String(by)]]);
  const r = await fetch(`${store.url}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${store.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
    signal: AbortSignal.timeout(1500),
  });
  if (!r.ok) throw new Error(`store ${r.status}`);
  const out = await r.json();
  if (!Array.isArray(out) || out.length !== cmds.length) throw new Error('store reply');
  return items.map((_, i) => {
    const cell = out[i * 2 + 1];
    if (!cell || cell.error !== undefined || !Number.isFinite(Number(cell.result))) throw new Error('store reply');
    return Number(cell.result);
  });
}

// Atomic counter for per-key limits an endpoint keeps itself (e.g. codes per email address):
// adds 1 to `key` (created with `ttlSec`) and returns the new total. Same store as the guard,
// with the same fall back to this instance's memory.
export async function bump(key, ttlSec, { now = Date.now() } = {}) {
  const item = [{ key: `ct:${key}`, by: 1, ttl: Math.max(1, Math.ceil(ttlSec)) }];
  try { return (await incr(storeConfig(), item, now))[0]; }
  catch { return (await incr({ memory: true }, item, now))[0]; }
}

// ---------- the check ----------
const dayStart = now => Math.floor((now + DAY_OFFSET_MS) / 86400000) * 86400000 - DAY_OFFSET_MS;
// Decide whether this request may go ahead. Never writes to `res`.
//   → { ok:true, staff? } or { ok:false, status:429|503, scope, retryAfter, message }
export async function allow(req, cls, { now = Date.now() } = {}) {
  const rule = limits()[cls];
  if (!rule) throw new Error(`guard: unknown class ${cls}`);
  const staff = verifyStaffPass(header(req, 'x-ah-pass'), now);
  if (staff) return { ok: true, staff: staff.name || true };

  const store = storeConfig();
  // Logged once per instance and never sent to Slack: every cold start is a new instance, so a
  // Slack note here would repeat on each one for as long as no store is connected.
  if (store.unconfigured && !alertAt.unconfigured) {
    alertAt.unconfigured = now;
    console.error(JSON.stringify({ fn: 'guard', cls, error: 'no counter store configured (KV_REST_API_URL / KV_REST_API_TOKEN); counting in memory' }));
  }
  try {
    return await count(store, req, cls, rule, now);
  } catch (e) {
    console.error(JSON.stringify({ fn: 'guard', cls, error: String(e && e.message), fallback: 'memory' }));
    if (now - alertAt.failed > 3600000) {
      alertAt.failed = now;
      await notify(`:warning: Playground limits: the counter store failed (${String(e && e.message).slice(0, 80)}). Counting per function instance until it recovers.`);
    }
    return count({ memory: true }, req, cls, rule, now);
  }
}
const alertAt = { unconfigured: 0, failed: 0 };   // unconfigured: logged once per instance; failed: one Slack note an hour per instance

// The two spend counters a paid call adds to: what this IP has spent today, then the shared total.
function spendItems(ip, cents, now) {
  const day = dayStart(now);
  const ttl = Math.ceil((day + 86400000 - now) / 1000) + 3600;
  return [{ key: `spend-ip:${ip}:${day}`, by: cents, ttl }, { key: `spend:${day}`, by: cents, ttl }];
}

// Give back the estimated spend of a call the provider refused (it answered with an error, so
// it cost us nothing). Only the spend is returned: the call still counts toward the caller's
// own request limits, so failing calls can't be used to reach the provider without limit.
// A refund that fails is skipped, which only over-counts.
export async function refund(req, cls, { now = Date.now() } = {}) {
  const rule = limits()[cls];
  if (!rule || !rule.cents || verifyStaffPass(header(req, 'x-ah-pass'), now)) return;
  try { await incr(storeConfig(), spendItems(clientIp(req), -rule.cents, now), now); } catch { /* over-counts, which is the safe side */ }
}

async function count(store, req, cls, rule, now) {
  const window = Number(rule.window) > 0 ? Number(rule.window) * 1000 : 86400000;
  const start = rule.window ? Math.floor(now / window) * window : dayStart(now);
  const ttl = Math.ceil((start + window - now) / 1000) + 60;
  const retryAfter = Math.max(1, Math.ceil((start + window - now) / 1000));
  const ip = clientIp(req);
  const items = [];
  if (rule.ip) items.push({ scope: 'ip', key: `rl:${cls}:ip:${ip}:${start}`, by: 1, ttl, limit: rule.ip });
  // `sub:` keeps a header-less caller's visitor counter apart from its IP counter.
  if (rule.visitor) items.push({ scope: 'visitor', key: `rl:${cls}:sub:${subjectOf(req)}:${start}`, by: 1, ttl, limit: rule.visitor });
  const totals = await incr(store, items, now);
  const hit = items.find((it, i) => totals[i] > it.limit);
  if (hit) return { ok: false, status: 429, scope: hit.scope, retryAfter, message: MESSAGES[hit.scope] };
  // Only calls that passed their own limits count toward the shared cap, so one caller
  // hammering past its limit can't use up everyone's day.
  if (rule.cents) {
    const day = dayStart(now);
    const dayLeft = Math.max(1, Math.ceil((day + 86400000 - now) / 1000));
    // First what this IP has spent today, then the shared total. A call refused here is not
    // added to the shared total.
    const [ipItem, dayItem] = spendItems(ip, rule.cents, now);
    const [ipSpent] = await incr(store, [ipItem], now);
    if (ipSpent > ipCapCents()) return { ok: false, status: 429, scope: 'ip', retryAfter: dayLeft, message: MESSAGES.ip };
    const [spent] = await incr(store, [dayItem], now);
    const cap = capCents();
    // The call that crosses a line tells Slack. A refund can take the total back under a line,
    // so a marker per line and day keeps a second crossing quiet.
    for (const [share, text] of [[0.8, 'has used 80% of'], [1, 'has reached']]) {
      const line = cap * share;
      if (!store.memory && cap > 0 && spent - rule.cents < line && spent >= line &&
          (await incr(store, [{ key: `alerted:${share}:${day}`, by: 1, ttl: dayItem.ttl }], now))[0] === 1) {
        await notify(`:money_with_wings: The playground ${text} today’s estimated AI budget (US$${(cap / 100).toFixed(0)}).` +
          (share === 1 ? ' Free use is paused until midnight (Sydney); team demo passes still work.' : ''));
      }
    }
    if (spent > cap) return { ok: false, status: 429, scope: 'daily', retryAfter: dayLeft, message: MESSAGES.daily };
  }
  return { ok: true };
}

// A short Slack note to the channel the session pings use. Never fails the request.
async function notify(text) {
  const bot = process.env.SLACK_BOT_TOKEN, hook = process.env.SLACK_WEBHOOK_URL;
  try {
    if (bot) {
      await fetch('https://slack.com/api/chat.postMessage', {
        method: 'POST', signal: AbortSignal.timeout(1500),
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${bot}` },
        body: JSON.stringify({ channel: process.env.SLACK_CHANNEL || 'C0CCA9T995K', text }),
      });
    } else if (hook) {
      await fetch(hook, { method: 'POST', signal: AbortSignal.timeout(1500), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
    }
  } catch { /* a missed note is not worth failing the call */ }
}

// allow() and, when refused, answer the request. Returns true when the endpoint may go on.
export async function guard(req, res, cls, opts) {
  const r = await allow(req, cls, opts);
  if (r.ok) return true;
  console.log(JSON.stringify({ fn: 'guard', cls, refused: r.scope, ip: clientIp(req) }));
  res.setHeader('Retry-After', String(r.retryAfter));
  res.setHeader('Cache-Control', 'no-store');
  res.status(r.status).json({ error: r.message, limit: cls, scope: r.scope, retryAfter: r.retryAfter });
  return false;
}
