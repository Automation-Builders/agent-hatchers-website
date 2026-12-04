// The #leads message for a "Book a call" lead.
//
// History: the old n8n "New Leads Bot" template was copied from the automationbuilders.ai site, which had
// an ROI calculator. Agent Hatchers has never had one, so the site never sends those fields and every
// booking arrived with "3-Year Value / Hours/Year / Cost/Year / Processes" left blank. The block below only
// appears when the booking actually carries calculator results; otherwise it is left out entirely.
export const LEADS_CHANNEL = 'C0B7G0GT0G3';   // #leads

// Our own test bookings never reach #leads: emails at these domains or with these local parts,
// plus any '@domain' / 'name@' entries in the ALERT_SKIP_LIST env var (comma-separated).
const SKIP = ['@agenthatchers.com', '@mailinator.com', 'test@', 'qa@'];
export function isTestBooking(email, env = process.env) {
  const em = String(email || '').toLowerCase().trim();
  const at = em.lastIndexOf('@');
  if (at < 1) return false;
  const local = em.slice(0, at), domain = em.slice(at + 1);
  return [...SKIP, ...String(env.ALERT_SKIP_LIST || '').split(',')].map(e => e.trim().toLowerCase()).filter(Boolean).some(e =>
    e.startsWith('@') ? domain === e.slice(1) || domain.endsWith('.' + e.slice(1)) : e.endsWith('@') && local === e.slice(0, -1));
}

const clean = (v, n = 120) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const money = v => { const n = Number(String(v).replace(/[^0-9.-]/g, '')); return Number.isFinite(n) && String(v).trim() !== '' ? `$${Math.round(n).toLocaleString('en-AU')}` : clean(v); };
const hours = v => { const n = Number(String(v).replace(/[^0-9.-]/g, '')); return Number.isFinite(n) && String(v).trim() !== '' ? `${Math.round(n).toLocaleString('en-AU')} hrs` : clean(v); };

// calc: { threeYearValue, hoursPerYear, costPerYear, processes } — any may be missing.
// → [label, value] rows that have a value; [] when the visitor skipped the calculator.
export function calculatorRows(calc) {
  if (!calc || typeof calc !== 'object') return [];
  const procs = Array.isArray(calc.processes) ? calc.processes.map(p => clean(p, 60)).filter(Boolean).join(', ') : clean(calc.processes, 300);
  return [
    ['3-Year Value', calc.threeYearValue, money],
    ['Hours/Year', calc.hoursPerYear, hours],
    ['Cost/Year', calc.costPerYear, money],
    ['Processes', procs, v => v]
  ].filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '').map(([l, v, f]) => [l, f(v)]);
}

export function bookingAlertText({ name, email, urgency, source, calc } = {}) {
  const lines = [':wave: *New Booking Request*', `*Name:* ${clean(name, 60) || '—'}`, `*Email:* ${clean(email)}`];
  if (clean(urgency)) lines.push(`*Urgency:* ${clean(urgency, 40)}`);
  if (clean(source)) lines.push(`*Source:* ${clean(source, 40)}`);
  const rows = calculatorRows(calc);
  if (rows.length) lines.push('', ':chart_with_upwards_trend: *Calculator Results*', ...rows.map(([l, v]) => `• ${l}: ${v}`));
  return lines.join('\n');
}
