import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp, useL, useW } from '../../app/ctx';
import { useCollection, log } from '../../services/store';
import { Badge, BarC, Btn, Card, FormDialog, Grid, LevelBadge, LineC, Matrix, PieC, Progress, ScatterC, Stat, Table, AreaC } from '../../components/app/Kit';
import { CATS, FIN_BASE, FIN_SERIES, FIN_YEARS } from '../../data/seed';
import { appetite, avg, byCat, fmt, kriStatus, level, LEVEL_COLOR, pct, ratios, residual, sum } from '../../utils/calc';

const yrs = FIN_YEARS.map(String);
const ser = (keys) => yrs.map((x, i) => ({ x, ...Object.fromEntries(keys.map((k) => [k, FIN_SERIES[k][i]])) }));
export const useRisks = () => { const c = useCollection('risks'); return { ...c, enriched: c.rows.map((r) => ({ ...r, inh: r.p * r.i, res: residual(r) })) }; };
const lvlData = (rs, f = (r) => r.p * r.i) => ['critical', 'high', 'medium', 'low'].map((l) => ({ name: l, value: rs.filter((r) => level(f(r)) === l).length, color: LEVEL_COLOR[l] }));

export function Dashboard() {
  const L = useL(); const risks = useRisks().enriched; const lim = useCollection('limits').rows; const kris = useCollection('kris').rows; const mit = useCollection('mitigations').rows;
  const ap = appetite(risks, lim); const alerts = kris.filter((k) => kriStatus(k) !== 'ok');
  return (
    <div className="space-y-4">
      <Grid><Stat label="Total risks" value={risks.length} sub={`${risks.filter((r) => level(r.inh) === 'critical').length} critical`} tone="bad" /><Stat label="Avg residual" value={avg(risks.map((r) => r.res)).toFixed(1)} sub="of 25" tone="warn" /><Stat label="Appetite breaches" value={ap.filter((a) => a.status === 'breach').length} sub={`${ap.filter((a) => a.status === 'warn').length} near tolerance`} tone="warn" /><Stat label="Active KRI alerts" value={alerts.length} sub={`${mit.filter((m) => m.status === 'overdue').length} overdue actions`} tone="bad" /></Grid>
      <div className="grid gap-4 lg:grid-cols-3"><Card title="Risk index trend" className="lg:col-span-2"><AreaC data={ser(['riskIdx', 'exposure'])} keys={['riskIdx', 'exposure']} /></Card><Card title="Inherent distribution"><PieC data={lvlData(risks)} /></Card></div>
      <Card title="Top risks"><Table exportName="top-risks" columns={[{ k: 'name', h: 'Risk' }, { k: 'cat', h: 'Category', v: (r) => L(CATS[r.cat]) }, { k: 'res', h: 'Residual', render: (r) => <LevelBadge s={r.res} />, v: (r) => r.res }]} rows={[...risks].sort((a, b) => b.res - a.res)} pageSize={5} /></Card>
    </div>
  );
}

const STM = {
  income: [['Revenue', 'revenue', 1], ['Cost of goods sold', 'cogs', -1], ['Operating expenses', 'opex', -1], ['EBIT', 'ebit', 1], ['Interest', 'interest', -1], ['Net income', 'netIncome', 1]],
  balance: [['Cash', 'cash', 1], ['Receivables', 'receivables', 1], ['Inventory', 'inventory', 1], ['Total assets', 'assets', 1], ['Total liabilities', 'liabilities', -1], ['Equity', 'equity', 1]],
  cash: [['Operating cash flow', 'ocf', 1], ['Investing', 'inv', -1], ['Financing', 'fin', 1], ['Net change', 'net', 1]],
};
export function FinStatement({ p }) {
  const rows = p === 'cash'
    ? [{ id: 1, line: 'Operating cash flow', v: FIN_BASE.netIncome + 900 }, { id: 2, line: 'Investing', v: -2100 }, { id: 3, line: 'Financing', v: -650 }, { id: 4, line: 'Net change', v: FIN_BASE.netIncome + 900 - 2100 - 650 }]
    : STM[p].map(([line, k], i) => ({ id: i, line, v: FIN_BASE[k] }));
  return (<div className="grid gap-4 lg:grid-cols-2"><Card title="DEMO ($K)"><Table exportName={`${p}-statement`} columns={[{ k: 'line', h: 'Line item' }, { k: 'v', h: 'FY2026', render: (r) => fmt(r.v), v: (r) => r.v }]} rows={rows} /></Card><Card title="Breakdown"><BarC data={rows.map((r) => ({ x: r.line.slice(0, 12), value: Math.abs(r.v) }))} keys={['value']} /></Card></div>);
}
const RG = { all: ['current', 'quick', 'gross', 'net', 'roe', 'debtEq', 'icr', 'assetTurn'], liquidity: ['current', 'quick', 'cash'], profitability: ['gross', 'net', 'roa', 'roe'], solvency: ['debtEq', 'debtAssets', 'icr'], efficiency: ['assetTurn', 'invTurn', 'dso'] };
export function FinRatios({ p }) {
  const r = ratios(FIN_BASE); const keys = RG[p];
  return (<div className="space-y-4"><Grid cols={3}>{keys.map((k) => <Stat key={k} label={k} value={fmt(r[k], 2)} />)}</Grid><Card title="Comparison"><BarC data={keys.map((k) => ({ x: k, value: Math.round(r[k] * 100) / 100 }))} keys={['value']} /></Card></div>);
}
export function FinTrends() { return (<div className="grid gap-4 lg:grid-cols-2"><Card title="Revenue vs Net income"><LineC data={ser(['revenue', 'netIncome'])} keys={['revenue', 'netIncome']} /></Card><Card title="Cash vs Debt"><AreaC data={ser(['cash', 'debt'])} keys={['cash', 'debt']} /></Card></div>); }
export function DataImport() {
  const { toast } = useApp(); const [rows, setRows] = useState([]);
  const onFile = (e) => { const f = e.target.files[0]; if (!f) return; if (!f.name.endsWith('.csv')) return toast('CSV only', 'err'); f.text().then((t) => { const ls = t.trim().split('\n').map((l) => l.split(',')); setRows(ls.slice(1).map((c, i) => ({ id: i, a: c[0], b: c[1], c: c[2] }))); toast(`${ls.length - 1} rows parsed (DEMO, not stored)`); }); };
  return (<Card title="CSV import (DEMO)"><input type="file" accept=".csv" onChange={onFile} className="text-sm" />{rows.length > 0 && <div className="mt-4"><Table exportName="import" columns={[{ k: 'a', h: 'Col 1' }, { k: 'b', h: 'Col 2' }, { k: 'c', h: 'Col 3' }]} rows={rows} /></div>}</Card>);
}

export function RiskOverview() { const rs = useRisks().enriched; return (<div className="grid gap-4 lg:grid-cols-2"><Card title="Inherent"><PieC data={lvlData(rs)} /></Card><Card title="Residual"><PieC data={lvlData(rs, (r) => r.res)} /></Card></div>); }
export function ByCategory() { const rs = useRisks().enriched; const g = byCat(rs); return (<div className="space-y-4"><Card title="Avg score by category"><BarC data={Object.keys(g).map((c) => ({ x: c, inherent: avg(g[c].map((r) => r.inh)), residual: avg(g[c].map((r) => r.res)) }))} keys={['inherent', 'residual']} /></Card></div>); }
export function RiskScores({ p }) { const L = useL(); const rs = useRisks().enriched; return (<Card><Table exportName={`risk-${p}`} columns={[{ k: 'name', h: 'Risk' }, { k: 'inh', h: 'Inherent (P×I)', render: (r) => <LevelBadge s={r.inh} />, v: (r) => r.inh }, { k: 'ctrl', h: 'Control %', render: (r) => `${r.ctrl}%`, v: (r) => r.ctrl }, { k: 'res', h: 'Residual', render: (r) => <LevelBadge s={r.res} />, v: (r) => r.res }]} rows={p === 'inherent' ? [...rs].sort((a, b) => b.inh - a.inh) : [...rs].sort((a, b) => b.res - a.res)} /></Card>); }
export function ProbImpact() { const rs = useRisks().enriched; return (<Card title="Probability × Impact"><ScatterC data={rs.map((r) => ({ p: r.p, i: r.i, s: r.p * r.i }))} /></Card>); }
export function RiskMatrix() { const rs = useRisks().enriched; const [sel, setSel] = useState([]); const L = useL(); return (<div className="grid gap-4 lg:grid-cols-3"><Card title="5×5 matrix" className="lg:col-span-2"><Matrix risks={rs} onCell={setSel} /></Card><Card title="Selected">{sel.length ? sel.map((r) => <p key={r.id} className="text-sm text-brand-900">• {L(r.name)} <LevelBadge s={r.p * r.i} /></p>) : <p className="text-sm text-slate-400">Click a cell</p>}</Card></div>); }

const STAT = { open: 'bad', mitigating: 'warn', identified: 'info', closed: 'ok' };
const OWN = ['Layla H.', 'Omar K.', 'Sara M.', 'Youssef A.', 'Nour B.', 'Karim D.', 'Hana R.'];
function riskFields(w) { return [
  { k: 'name', label: 'Name', required: true, wide: true }, { k: 'cat', label: 'Category', type: 'select', options: Object.keys(CATS).map((c) => ({ v: c, l: CATS[c] })), def: 'credit' },
  { k: 'owner', label: 'Owner', type: 'select', options: OWN, def: OWN[0] }, { k: 'p', label: 'Probability (1-5)', type: 'number', min: 1, max: 5, required: true, def: 3 }, { k: 'i', label: 'Impact (1-5)', type: 'number', min: 1, max: 5, required: true, def: 3 },
  { k: 'ctrl', label: 'Control effectiveness %', type: 'number', min: 0, max: 100, required: true, def: 40 }, { k: 'status', label: 'Status', type: 'select', options: Object.keys(STAT), def: 'identified' }, { k: 'review', label: 'Next review', type: 'date', required: true, def: '2027-01-30' }]; }
export function RiskList({ mode = 'list', status }) {
  const w = useW(); const L = useL(); const { user, toast, can } = useApp(); const { rows, enriched, add, update, remove } = useRisks(); const h = useCollection('history');
  const [dlg, setDlg] = useState(null); const edit = can('edit');
  const data = status ? enriched.filter((r) => r.status === status) : enriched;
  const save = (v) => { if (dlg.id) { update(dlg.id, v); h.add({ at: new Date().toISOString().slice(0, 10), who: user.name, what: `Edited risk #${dlg.id}` }); } else { add(v); h.add({ at: new Date().toISOString().slice(0, 10), who: user.name, what: `Created risk "${v.name}"` }); } toast(w('saved')); setDlg(null); log(user.email, 'risk saved'); };
  return (<Card actions={edit && <Btn onClick={() => setDlg({})}>+ {w('add')}</Btn>}>
    {!edit && <p className="mb-2 text-xs text-amber-600">{w('readonly')}</p>}
    <Table exportName="risk-register" columns={[{ k: 'id', h: '#' }, { k: 'name', h: 'Risk' }, { k: 'cat', h: 'Category', v: (r) => L(CATS[r.cat]) }, { k: 'owner', h: 'Owner' }, { k: 'res', h: 'Residual', render: (r) => <LevelBadge s={r.res} />, v: (r) => r.res }, { k: 'status', h: 'Status', render: (r) => <Badge tone={STAT[r.status]}>{r.status}</Badge> }]} rows={data} filters={{ options: Object.keys(STAT), fn: (r) => r.status }}
      actions={(r) => <><Link to={`/app/register/details?id=${r.id}`} className="text-xs font-bold text-brand-600 underline">Details</Link>{edit && <><Btn tone="ghost" onClick={() => setDlg(rows.find((x) => x.id === r.id))}>{w('edit')}</Btn><Btn tone="danger" onClick={() => { remove(r.id); toast(w('deleted')); }}>{w('del')}</Btn></>}</>} />
    {dlg && <FormDialog title={dlg.id ? w('edit') : w('add')} fields={riskFields(w)} initial={dlg} onSubmit={save} onClose={() => setDlg(null)} />}</Card>);
}
export function RiskCreate() { const { add, rows } = useRisks(); const w = useW(); const { toast, can } = useApp(); const [n, setN] = useState(0); if (!can('edit')) return <Card><p>{w('readonly')}</p></Card>; return (<Card title={`Create risk · total ${rows.length + n}`}><div className="max-w-xl"><FormDialogInline key={n} fields={riskFields(w)} onSubmit={(v) => { add(v); setN(n + 1); toast(w('saved')); }} /></div></Card>); }
export function FormDialogInline(props) { return <FormDialog {...props} inline title="" onClose={() => {}} />; }
export function RiskDetails() {
  const L = useL(); const { enriched } = useRisks(); const m = useCollection('mitigations').rows; const [id, setId] = useState(new URLSearchParams(window.location.search).get('id') || enriched[0]?.id);
  const r = enriched.find((x) => String(x.id) === String(id)); if (!r) return null;
  return (<div className="space-y-4"><select value={id} onChange={(e) => setId(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-brand-900">{enriched.map((x) => <option key={x.id} value={x.id}>{L(x.name)}</option>)}</select>
    <Grid><Stat label="Inherent" value={r.inh} /><Stat label="Residual" value={r.res} /><Stat label="Control" value={`${r.ctrl}%`} /><Stat label="Next review" value={r.review} /></Grid>
    <Card title="Linked mitigations">{m.filter((x) => x.riskId === r.id).map((x) => <div key={x.id} className="mb-2 text-sm text-brand-900">{L(x.title)}<Progress v={x.progress} /></div>)}{!m.some((x) => x.riskId === r.id) && <p className="text-sm text-slate-400">None</p>}</Card></div>);
}
export function RiskEdit() { const w = useW(); const L = useL(); const { rows, update } = useRisks(); const { toast, can } = useApp(); const [id, setId] = useState(rows[0]?.id); const r = rows.find((x) => x.id === Number(id)); if (!can('edit')) return <Card><p>{w('readonly')}</p></Card>; return (<Card title={w('edit')}><select value={id} onChange={(e) => setId(e.target.value)} className="mb-4 rounded-lg border border-slate-300 px-3 py-2 text-sm">{rows.map((x) => <option key={x.id} value={x.id}>{L(x.name)}</option>)}</select>{r && <div className="max-w-xl"><FormDialogInline key={r.id} fields={riskFields(w)} initial={r} onSubmit={(v) => { update(r.id, v); toast(w('saved')); }} /></div>}</Card>); }
export function RiskHistory() { const { rows } = useCollection('history'); return <Card><Table exportName="history" columns={[{ k: 'at', h: 'Date' }, { k: 'who', h: 'By' }, { k: 'what', h: 'Change' }]} rows={rows} /></Card>; }
export function Owners() { const { enriched } = useRisks(); const g = {}; enriched.forEach((r) => { (g[r.owner] ||= []).push(r); }); return (<Card><Table exportName="owners" columns={[{ k: 'id', h: 'Owner' }, { k: 'n', h: 'Risks' }, { k: 'avg', h: 'Avg residual' }]} rows={Object.keys(g).map((o) => ({ id: o, n: g[o].length, avg: avg(g[o].map((r) => r.res)).toFixed(1) }))} /></Card>); }
export function Review() { const w = useW(); const { enriched, update } = useRisks(); const { toast } = useApp(); const due = [...enriched].sort((a, b) => a.review.localeCompare(b.review)); return (<Card><Table exportName="reviews" columns={[{ k: 'name', h: 'Risk' }, { k: 'review', h: 'Due' }, { k: 'overdue', h: 'State', v: (r) => (r.review < '2026-12-07' ? 'overdue' : 'upcoming'), render: (r) => <Badge tone={r.review < '2026-12-07' ? 'bad' : 'ok'}>{r.review < '2026-12-07' ? 'overdue' : 'upcoming'}</Badge> }]} rows={due} actions={(r) => <Btn tone="ghost" onClick={() => { update(r.id, { review: '2027-03-01' }); toast(w('saved')); }}>Mark reviewed</Btn>} /></Card>); }
