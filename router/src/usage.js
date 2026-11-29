// Usage and quota view: tokens and requests per provider / model per day, and
// today's use against the daily limits the catalog publishes for each free tier.
// Pure functions over the day records kept in state.json (state.dayRecords()).

const NUM = '(\\d[\\d,]*(?:\\.\\d+)?)\\s*([kKmM])?';

function toNumber(n, unit) {
  let v = parseFloat(String(n).replace(/,/g, ''));
  if (!Number.isFinite(v)) return null;
  if (unit && /k/i.test(unit)) v *= 1e3;
  if (unit && /m/i.test(unit)) v *= 1e6;
  return Math.round(v);
}

/**
 * Best-effort reading of a catalog `daily_limit` text, e.g.
 * "1,000 requests/day and 200K tokens/day on gpt-oss" → { requests: 1000, tokens: 200000 }.
 * Ranges ("50-500 requests/day") give the lower bound. Unknown → null.
 */
export function parseDailyLimit(text) {
  const s = String(text || '');
  const out = { requests: null, tokens: null };
  const req = s.match(new RegExp(`(?:${NUM}\\s*[-–]\\s*)?${NUM}\\s*(?:free[- ]model\\s+|free\\s+|api\\s+)?(?:requests?|calls?|req)\\s*(?:\\/|per\\s+)\\s*(?:day|24\\s*h)`, 'i'))
    || s.match(new RegExp(`${NUM}\\s*(?:RPD)\\b`, 'i'));
  if (req) {
    const lo = req.length > 3 && req[1] ? toNumber(req[1], req[2]) : null;
    const hi = req.length > 3 ? toNumber(req[3], req[4]) : toNumber(req[1], req[2]);
    out.requests = lo != null && hi != null ? Math.min(lo, hi) : hi;
  }
  const tok = s.match(new RegExp(`${NUM}\\s*tokens?\\s*(?:\\/|per\\s+)\\s*day`, 'i'));
  if (tok) out.tokens = toNumber(tok[1], tok[2]);
  return out;
}

const pct = (used, limit) => (limit ? Math.round((used / limit) * 1000) / 10 : null);

/**
 * records: [{ day, requests, ok, fail, tokens_in, tokens_out, by_model, trim_saved_bytes }]
 * providers: Map or object slug → { name, dailyLimit }
 */
export function usageReport(records, providers = new Map(), { now = Date.now() } = {}) {
  const prov = (slug) => (providers instanceof Map ? providers.get(slug) : providers[slug]) || null;
  const rows = [];
  const days = [];
  for (const r of records || []) {
    days.push({ day: r.day, requests: r.requests || 0, ok: r.ok || 0, fail: r.fail || 0, tokens_in: r.tokens_in || 0, tokens_out: r.tokens_out || 0, trim_saved_bytes: r.trim_saved_bytes || 0 });
    for (const [id, v] of Object.entries(r.by_model || {})) {
      const i = id.indexOf('/');
      rows.push({ day: r.day, provider: id.slice(0, i), model: id.slice(i + 1), requests: v.requests || 0, ok: v.ok || 0, fail: v.fail || 0, tokens_in: v.tokens_in || 0, tokens_out: v.tokens_out || 0 });
    }
  }
  rows.sort((a, b) => (a.day < b.day ? 1 : a.day > b.day ? -1 : b.tokens_in + b.tokens_out - (a.tokens_in + a.tokens_out)));

  const todayKey = new Date(now).toISOString().slice(0, 10);
  const midnight = Date.UTC(new Date(now).getUTCFullYear(), new Date(now).getUTCMonth(), new Date(now).getUTCDate());
  const fraction = Math.min(1, Math.max(1 / 24, (now - midnight) / 86400e3)); // early-day projections are capped
  const todayRows = rows.filter((r) => r.day === todayKey);
  const byProv = new Map();
  for (const r of todayRows) {
    const a = byProv.get(r.provider) || { provider: r.provider, requests: 0, ok: 0, fail: 0, tokens_in: 0, tokens_out: 0, models: 0 };
    a.requests += r.requests; a.ok += r.ok; a.fail += r.fail; a.tokens_in += r.tokens_in; a.tokens_out += r.tokens_out; a.models++;
    byProv.set(r.provider, a);
  }
  const todayProviders = [...byProv.values()].map((a) => {
    const p = prov(a.provider);
    const lim = parseDailyLimit(p?.dailyLimit);
    const tokens = a.tokens_in + a.tokens_out;
    const projReq = Math.round(a.requests / fraction);
    const projTok = Math.round(tokens / fraction);
    return {
      ...a,
      name: p?.name || a.provider,
      tokens,
      limit_text: p?.dailyLimit || null,
      limit_requests: lim.requests,
      limit_tokens: lim.tokens,
      pct_requests: pct(a.requests, lim.requests),
      pct_tokens: pct(tokens, lim.tokens),
      projected_requests: projReq,
      projected_tokens: projTok,
      // "will this provider run out today at the current pace?"
      at_risk: Boolean((lim.requests && projReq >= lim.requests) || (lim.tokens && projTok >= lim.tokens)),
    };
  }).sort((x, y) => y.tokens - x.tokens || y.requests - x.requests);

  const totals = days.reduce((t, d) => ({ requests: t.requests + d.requests, tokens_in: t.tokens_in + d.tokens_in, tokens_out: t.tokens_out + d.tokens_out, trim_saved_bytes: t.trim_saved_bytes + d.trim_saved_bytes }), { requests: 0, tokens_in: 0, tokens_out: 0, trim_saved_bytes: 0 });
  return {
    days,
    rows,
    today: { day: todayKey, fraction_of_day: Math.round(fraction * 1000) / 1000, providers: todayProviders, models: todayRows },
    totals,
  };
}
