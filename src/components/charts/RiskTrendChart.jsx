import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TREND } from '../../data/demo';
import { useLang } from '../../i18n';

function Tip({ active, payload, label, names }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-brand-900 px-3 py-2 text-xs font-bold text-white shadow-xl">
      <div className="mb-1 opacity-70">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2" dir="ltr">
          <i className="h-2 w-2 rounded-full" style={{ background: p.color }} />{names[p.dataKey]}: {p.value}%
        </div>
      ))}
    </div>
  );
}

export default function RiskTrendChart({ months, names, height = 240 }) {
  const { isRtl } = useLang();
  const data = TREND.map((d) => ({ ...d, name: months[d.m] }));
  return (
    <div style={{ height }} dir="ltr" className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="gRes" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#00D6A0" stopOpacity=".35" /><stop offset="1" stopColor="#00D6A0" stopOpacity="0" /></linearGradient>
            <linearGradient id="gTot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f9bff" stopOpacity=".3" /><stop offset="1" stopColor="#4f9bff" stopOpacity="0" /></linearGradient>
          </defs>
          <CartesianGrid stroke="#e6eeea" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6a7f76' }} axisLine={false} tickLine={false} reversed={isRtl} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6a7f76' }} axisLine={false} tickLine={false} orientation={isRtl ? 'right' : 'left'} />
          <Tooltip content={<Tip names={names} />} cursor={{ stroke: '#00D6A0', strokeDasharray: '3 4' }} />
          <Area type="monotone" dataKey="residual" stroke="#00D6A0" strokeWidth={2.6} fill="url(#gRes)" animationDuration={1600} />
          <Area type="monotone" dataKey="total" stroke="#4f9bff" strokeWidth={2.6} fill="url(#gTot)" animationDuration={1900} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
