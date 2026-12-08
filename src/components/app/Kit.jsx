import { Fragment, useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart, ScatterChart, Scatter, ZAxis } from 'recharts';
import { ArrowDown, ArrowUp, Download, Search, X } from 'lucide-react';
import { useL, useW } from '../../app/ctx';
import { LEVEL_COLOR, level } from '../../utils/calc';

export const PALETTE = ['#1A9B6C', '#D4A537', '#0B4A36', '#7ED4AE', '#B8861B', '#34B887'];
const tones = { ok: 'bg-emerald-100 text-emerald-700', warn: 'bg-amber-100 text-amber-700', bad: 'bg-red-100 text-red-700', info: 'bg-blue-100 text-blue-700', gray: 'bg-slate-100 text-slate-600' };
export const Badge = ({ tone = 'gray', children }) => <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${tones[tone]}`}>{children}</span>;
export const LevelBadge = ({ s }) => { const l = level(s); return <Badge tone={{ critical: 'bad', high: 'warn', medium: 'info', low: 'ok' }[l]}>{s} · {l}</Badge>; };
export const Card = ({ title, actions, children, className = '' }) => (
  <section className={`min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 ${className}`}>
    {(title || actions) && <div className="mb-4 flex flex-wrap items-center justify-between gap-2">{title && <h3 className="font-extrabold text-brand-900">{title}</h3>}<div className="flex flex-wrap gap-2">{actions}</div></div>}
    {children}
  </section>
);
export const Stat = ({ label, value, sub, tone = 'ok' }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs font-semibold text-slate-500">{label}</p><p className="mt-1 text-2xl font-extrabold text-brand-900" dir="ltr">{value}</p>{sub && <p className={`mt-1 text-xs font-bold ${tone === 'bad' ? 'text-red-600' : tone === 'warn' ? 'text-amber-600' : 'text-emerald-600'}`}>{sub}</p>}</div>
);
export const Grid = ({ cols = 4, children }) => <div className={`grid grid-cols-2 gap-3 sm:gap-4 ${cols === 4 ? 'xl:grid-cols-4' : cols === 3 ? 'xl:grid-cols-3' : ''}`}>{children}</div>;
export const Btn = ({ tone = 'primary', className = '', ...p }) => (
  <button {...p} className={`rounded-full px-4 py-2 text-sm font-bold transition disabled:opacity-40 ${tone === 'primary' ? 'bg-gold text-gold-on hover:bg-gold-hover' : tone === 'danger' ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'border border-slate-300 text-brand-900 hover:bg-slate-100'} ${className}`} />
);
export const Progress = ({ v, tone }) => <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full" style={{ width: `${Math.min(100, v)}%`, background: tone || (v > 100 ? '#ef4444' : '#1A9B6C') }} /></div>;

export function toCSV(name, rows) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  const esc = (v) => `"${String(typeof v === 'object' ? JSON.stringify(v) : v ?? '').replace(/"/g, '""')}"`;
  const blob = new Blob(['\ufeff' + [keys.join(','), ...rows.map((r) => keys.map((k) => esc(r[k])).join(','))].join('\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${name}.csv`; a.click(); URL.revokeObjectURL(a.href);
}

/** Search + sort + paginate + CSV table. columns: [{k,h,render?,sort?,v?}] */
export function Table({ columns, rows, exportName = 'export', pageSize = 6, actions, filters }) {
  const w = useW(); const L = useL();
  const [q, setQ] = useState(''); const [sort, setSort] = useState(null); const [page, setPage] = useState(0); const [f, setF] = useState('all');
  const val = (r, c) => (c.v ? c.v(r) : L(r[c.k]));
  const data = useMemo(() => {
    let d = rows.filter((r) => (f === 'all' || filters?.fn(r) === f) && columns.some((c) => String(val(r, c)).toLowerCase().includes(q.toLowerCase())));
    if (sort) { const c = columns.find((x) => x.k === sort.k); d = [...d].sort((a, b) => (val(a, c) > val(b, c) ? 1 : -1) * sort.dir); }
    return d;
  }, [rows, q, sort, f]); // eslint-disable-line
  const pages = Math.max(1, Math.ceil(data.length / pageSize)); const cur = Math.min(page, pages - 1);
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5"><Search size={14} /><input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={w('search')} className="bg-transparent text-sm outline-none" /></label>
        {filters && <select value={f} onChange={(e) => { setF(e.target.value); setPage(0); }} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm"><option value="all">{w('all')}</option>{filters.options.map((o) => <option key={o} value={o}>{L(filters.label?.[o]) || o}</option>)}</select>}
        <Btn tone="ghost" className="ms-auto" onClick={() => toCSV(exportName, data.map((r) => Object.fromEntries(columns.map((c) => [c.k, val(r, c)]))))}><Download size={14} className="me-1 inline" />{w('csv')}</Btn>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[560px] text-start text-sm">
          <thead className="bg-slate-50 text-xs text-slate-500"><tr>{columns.map((c) => <th key={c.k} className="cursor-pointer px-3 py-2 text-start" onClick={() => setSort((s) => ({ k: c.k, dir: s?.k === c.k ? -s.dir : 1 }))}>{c.h}{sort?.k === c.k && (sort.dir > 0 ? <ArrowUp size={12} className="ms-1 inline" /> : <ArrowDown size={12} className="ms-1 inline" />)}</th>)}{actions && <th className="px-3 py-2 text-start">{w('actions')}</th>}</tr></thead>
          <tbody>{data.slice(cur * pageSize, (cur + 1) * pageSize).map((r) => <tr key={r.id} className="border-t border-slate-100 text-brand-900 hover:bg-slate-50">{columns.map((c) => <td key={c.k} className="px-3 py-2">{c.render ? c.render(r) : val(r, c)}</td>)}{actions && <td className="px-3 py-2"><div className="flex gap-1">{actions(r)}</div></td>}</tr>)}{!data.length && <tr><td colSpan={9} className="p-6 text-center text-slate-400">{w('none')}</td></tr>}</tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500"><span>{data.length} · {w('page')} {cur + 1}/{pages}</span><span className="flex gap-2"><Btn tone="ghost" disabled={cur === 0} onClick={() => setPage(cur - 1)}>{w('prev')}</Btn><Btn tone="ghost" disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)}>{w('next')}</Btn></span></div>
    </div>
  );
}

/** Validated form dialog. fields: [{k,label,type,options,required,min,max,validate}] */
export function FormDialog({ title, fields, initial = {}, onSubmit, onClose, inline }) {
  const w = useW(); const L = useL();
  const [v, setV] = useState(() => Object.fromEntries(fields.map((f) => [f.k, initial[f.k] != null ? (typeof initial[f.k] === 'object' ? L(initial[f.k]) : initial[f.k]) : f.def ?? ''])));
  const [err, setErr] = useState({});
  const submit = (e) => {
    e.preventDefault(); const er = {};
    fields.forEach((f) => {
      const x = v[f.k];
      if (f.required && String(x).trim() === '') er[f.k] = w('required');
      else if (f.type === 'number' && x !== '' && (Number(x) < (f.min ?? -Infinity) || Number(x) > (f.max ?? Infinity))) er[f.k] = `${w('range')} (${f.min}–${f.max})`;
      else if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(x)) er[f.k] = w('invalidEmail');
      else if (f.validate && f.validate(x, v)) er[f.k] = w(f.validate(x, v));
    });
    setErr(er);
    if (!Object.keys(er).length) onSubmit(Object.fromEntries(fields.map((f) => [f.k, f.type === 'number' ? Number(v[f.k]) : v[f.k]])));
  };
  return (
    <div className={inline ? '' : 'fixed inset-0 z-[150] grid place-items-center bg-black/50 p-4'} role={inline ? undefined : 'dialog'} aria-modal={inline ? undefined : 'true'}>
      <form onSubmit={submit} noValidate className={inline ? 'text-brand-900' : 'max-h-[90vh] w-full max-w-lg overflow-auto rounded-2xl bg-white p-6 text-brand-900 shadow-2xl'}>
        {!inline && <div className="mb-4 flex items-center justify-between"><h3 className="text-lg font-extrabold">{title}</h3><button type="button" onClick={onClose} aria-label="close"><X size={18} /></button></div>}
        <div className="grid gap-3 sm:grid-cols-2">{fields.map((f) => (
          <label key={f.k} className={`text-sm font-semibold ${f.wide ? 'sm:col-span-2' : ''}`}>{f.label}
            {f.type === 'select' ? <select value={v[f.k]} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">{f.options.map((o) => <option key={o.v ?? o} value={o.v ?? o}>{L(o.l ?? o)}</option>)}</select>
              : f.type === 'textarea' ? <textarea value={v[f.k]} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} rows={3} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
              : <input type={f.type === 'email' ? 'email' : f.type || 'text'} value={v[f.k]} onChange={(e) => setV({ ...v, [f.k]: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />}
            {err[f.k] && <span className="text-xs text-red-600">{err[f.k]}</span>}
          </label>))}</div>
        <div className="mt-5 flex justify-end gap-2">{!inline && <Btn type="button" tone="ghost" onClick={onClose}>{w('cancel')}</Btn>}<Btn type="submit">{w('save')}</Btn></div>
      </form>
    </div>
  );
}

const tip = { contentStyle: { borderRadius: 12, border: '1px solid #e2e8f0' } };
const Box = ({ h = 260, children }) => <div dir="ltr" style={{ height: h }}><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>;
export const LineC = ({ data, keys, h }) => <Box h={h}><LineChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" /><XAxis dataKey="x" fontSize={11} /><YAxis fontSize={11} /><Tooltip {...tip} /><Legend />{keys.map((k, i) => <Line key={k} type="monotone" dataKey={k} stroke={PALETTE[i]} strokeWidth={2.5} dot={false} strokeDasharray={k.includes('forecast') ? '5 4' : undefined} />)}</LineChart></Box>;
export const AreaC = ({ data, keys, h }) => <Box h={h}><AreaChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" /><XAxis dataKey="x" fontSize={11} /><YAxis fontSize={11} /><Tooltip {...tip} /><Legend />{keys.map((k, i) => <Area key={k} type="monotone" dataKey={k} stroke={PALETTE[i]} fill={PALETTE[i]} fillOpacity={0.18} />)}</AreaChart></Box>;
export const BarC = ({ data, keys, h }) => <Box h={h}><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" /><XAxis dataKey="x" fontSize={11} /><YAxis fontSize={11} /><Tooltip {...tip} /><Legend />{keys.map((k, i) => <Bar key={k} dataKey={k} fill={PALETTE[i]} radius={[6, 6, 0, 0]} />)}</BarChart></Box>;
export const PieC = ({ data, h = 240 }) => <Box h={h}><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>{data.map((d, i) => <Cell key={i} fill={d.color || PALETTE[i % 6]} />)}</Pie><Tooltip {...tip} /><Legend /></PieChart></Box>;
export const ScatterC = ({ data, h = 300 }) => <Box h={h}><ScatterChart><CartesianGrid stroke="#e2e8f0" /><XAxis type="number" dataKey="p" name="Probability" domain={[0, 6]} fontSize={11} /><YAxis type="number" dataKey="i" name="Impact" domain={[0, 6]} fontSize={11} /><ZAxis type="number" dataKey="s" range={[80, 400]} /><Tooltip {...tip} /><Scatter data={data}>{data.map((d, i) => <Cell key={i} fill={LEVEL_COLOR[level(d.s)]} />)}</Scatter></ScatterChart></Box>;

export function Matrix({ risks, onCell }) {
  const L = useL();
  return (
    <div dir="ltr" className="overflow-x-auto"><div className="grid min-w-[280px] grid-cols-[auto_repeat(5,minmax(0,1fr))] gap-1 text-center text-xs">
      {[5, 4, 3, 2, 1].map((i) => (<Fragment key={i}><div className="grid place-items-center pe-2 font-bold text-slate-500">I{i}</div>{[1, 2, 3, 4, 5].map((p) => { const here = risks.filter((r) => r.p === p && r.i === i); return <button key={`${p}${i}`} onClick={() => onCell?.(here)} className="min-h-[48px] rounded-lg p-1 sm:min-h-[48px] sm:min-h-[64px] text-white" style={{ background: LEVEL_COLOR[level(p * i)], opacity: 0.55 + here.length * 0.15 }}><b>{p * i}</b><div className="text-[10px] leading-tight">{here.map((r) => L(r.name).slice(0, 14)).join(' · ')}</div></button>; })}</Fragment>))}
      <div />{[1, 2, 3, 4, 5].map((p) => <div key={p} className="font-bold text-slate-500">P{p}</div>)}
    </div></div>
  );
}
