/** Deterministic demo calculations (no randomness, no AI). */
export const score = (p, i) => p * i;
export const residual = (r) => Math.round(r.p * r.i * (1 - r.ctrl / 100) * 10) / 10;
export const level = (s) => (s >= 15 ? 'critical' : s >= 10 ? 'high' : s >= 5 ? 'medium' : 'low');
export const LEVEL_COLOR = { critical: '#ef4444', high: '#f59e0b', medium: '#4f9bff', low: '#19d3a8' };
export const sum = (a) => a.reduce((x, y) => x + y, 0);
export const avg = (a) => (a.length ? sum(a) / a.length : 0);
export const pct = (n, d) => (d ? Math.round((n / d) * 1000) / 10 : 0);
export const fmt = (n, d = 0) => Number(n).toLocaleString('en-US', { maximumFractionDigits: d });
export const byCat = (risks) => {
  const m = {};
  risks.forEach((r) => { (m[r.cat] ||= []).push(r); });
  return m;
};
/** Appetite: utilization = total residual score of a category / its limit. */
export const appetite = (risks, limits) =>
  limits.map((l) => {
    const used = Math.round(sum(risks.filter((r) => r.cat === l.cat).map(residual)) * 10) / 10;
    const u = pct(used, l.limit);
    return { ...l, used, util: u, status: u > 100 ? 'breach' : u >= l.tolerance ? 'warn' : 'ok' };
  });
export const kriStatus = (k) => {
  const bad = k.dir === 'up' ? (v, t) => v >= t : (v, t) => v <= t;
  return bad(k.value, k.crit) ? 'critical' : bad(k.value, k.warn) ? 'warning' : 'ok';
};
/** Linear regression forecast: next n points from series. */
export function forecast(series, n = 6) {
  const N = series.length, xs = series.map((_, i) => i), mx = avg(xs), my = avg(series);
  const b = sum(xs.map((x, i) => (x - mx) * (series[i] - my))) / (sum(xs.map((x) => (x - mx) ** 2)) || 1);
  const a = my - b * mx;
  return Array.from({ length: n }, (_, k) => Math.round((a + b * (N + k)) * 10) / 10);
}
export const ratios = (f) => ({
  current: f.currentAssets / f.currentLiab, quick: (f.currentAssets - f.inventory) / f.currentLiab, cash: f.cash / f.currentLiab,
  gross: pct(f.revenue - f.cogs, f.revenue), net: pct(f.netIncome, f.revenue), roa: pct(f.netIncome, f.assets), roe: pct(f.netIncome, f.equity),
  debtEq: f.debt / f.equity, debtAssets: pct(f.liabilities, f.assets), icr: f.ebit / f.interest,
  assetTurn: f.revenue / f.assets, invTurn: f.cogs / f.inventory, dso: (f.receivables / f.revenue) * 365,
});
/** Scenario shock on a financial base. */
export function simulate(base, s) {
  const revenue = base.revenue * (1 + s.rev / 100);
  const cogs = base.cogs * (1 + s.cost / 100);
  const interest = base.interest * (1 + s.rate / 100);
  const ebit = revenue - cogs - base.opex;
  const netIncome = Math.round((ebit - interest) * 0.85);
  const cash = base.cash + (netIncome - base.netIncome) - (s.fx / 100) * base.debt * 0.3;
  const f = { ...base, revenue, cogs, ebit, interest, netIncome, cash };
  const riskUplift = Math.round(Math.max(0, (-s.rev + s.cost + s.rate / 2 + s.fx) / 4) * 10) / 10;
  return { ...f, ratios: ratios(f), riskUplift };
}
