// Marketing consent from the prototype's email question (Spam Act 2003: express consent before
// marketing email). The page sends { given, at, text }: whether the "tips and updates" box was
// ticked, when (ISO time, browser clock) and the exact wording they saw. We keep that, plus our
// own server time, as the consent record. Only a tick files the contact under "Prototype leads";
// without one they still get their agent link but join no mailing list.
const clip = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

export function readConsent(raw, now = Date.now()) {
  if (!raw || typeof raw !== 'object') return { given: false, at: '', text: '', recordedAt: new Date(now).toISOString() };
  const given = raw.given === true;
  const t = Date.parse(raw.at);
  return {
    given,
    // a ticked box with a missing or silly browser time falls back to ours
    at: given ? (Number.isFinite(t) && Math.abs(t - now) < 7 * 864e5 ? new Date(t).toISOString() : new Date(now).toISOString()) : '',
    text: clip(raw.text, 300),
    recordedAt: new Date(now).toISOString()
  };
}
export const consentPath = key => `sessions-consent/${key}.json`;
// One file per address holding every consent decision, newest last.
export function appendConsent(prev, entry) {
  const history = Array.isArray(prev && prev.history) ? prev.history.slice(-49) : [];
  return { given: entry.given, at: entry.at, text: entry.text, history: [...history, entry] };
}
