// Which prototype activity is worth a Slack alert in #leads, and what counts as our own test traffic.
//
// The skip-list is ONE value: ALERT_SKIP_LIST below, plus anything in the ALERT_SKIP_LIST env var
// (same format, added on top, so new entries don't need a deploy of code). Comma-separated entries:
//   @domain.com       an email at that domain (or a subdomain of it)
//   name@             an email whose local part is exactly "name" (test@, qa@)
//   company:Word      a company name containing that word or phrase (whole words, any case)
//   ip:1.2.3.4        a visitor IP (exact match) — add the office / home IPs here
export const ALERT_SKIP_LIST = [
  '@agenthatchers.com', '@mailinator.com', 'test@', 'qa@',
  'company:QA', 'company:Test', 'company:Probe', 'company:Demo Company'
].join(', ');

export const LEADS_CHANNEL = 'C0B7G0GT0G3';   // #leads — #customers is for paying customers only

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function parseSkipList(env = process.env) {
  const rules = { domains: [], locals: [], companies: [], ips: [] };
  for (const raw of `${ALERT_SKIP_LIST},${env.ALERT_SKIP_LIST || ''}`.split(',')) {
    const e = raw.trim();
    if (!e) continue;
    const low = e.toLowerCase();
    if (low.startsWith('company:')) { const w = e.slice(8).trim(); if (w) rules.companies.push(new RegExp(`(^|[^a-z0-9])${esc(w)}($|[^a-z0-9])`, 'i')); }
    else if (low.startsWith('ip:')) { const ip = e.slice(3).trim(); if (ip) rules.ips.push(ip); }
    else if (low.startsWith('@')) rules.domains.push(low.slice(1));
    else if (low.endsWith('@')) rules.locals.push(low.slice(0, -1));
  }
  return rules;
}

// → the reason this is test traffic ('email test@x.com', 'company "QA probe 3"', 'ip …'), or '' for a real visitor.
export function testTrafficReason({ email = '', company = '', ip = '' } = {}, env = process.env) {
  const r = parseSkipList(env);
  const em = String(email || '').toLowerCase().trim();
  if (em.includes('@')) {
    const [local, domain] = [em.slice(0, em.lastIndexOf('@')), em.slice(em.lastIndexOf('@') + 1)];
    if (r.domains.some(d => domain === d || domain.endsWith('.' + d))) return `email ${em}`;
    if (r.locals.includes(local)) return `email ${em}`;
  }
  if (company && r.companies.some(re => re.test(company))) return `company "${company}"`;
  const visitor = String(ip || '').trim();
  if (visitor && r.ips.includes(visitor)) return `ip ${visitor}`;
  return '';
}

// "12 anonymous hatches since yesterday's summary: 5 hospitality, 4 travel, 3 other"
export function anonSummaryText(records) {
  const n = records.length;
  if (!n) return '';
  const counts = new Map();
  for (const r of records) {
    const k = String(r.industry || '').trim().toLowerCase() || 'industry not given';
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  const parts = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([k, c]) => `${c} ${k}`);
  return `:hatching_chick: ${n} anonymous hatch${n === 1 ? '' : 'es'} in the prototype in the last day (no email left): ${parts.join(', ')}`;
}
