import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import { MIX } from '../../data/demo';

export default function RiskDonut({ labels, height = 170 }) {
  return (
    <div className="flex items-center gap-4" dir="ltr">
      <div style={{ height, width: height }} className="shrink-0">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={MIX} dataKey="value" innerRadius="62%" outerRadius="92%" paddingAngle={3} stroke="none" animationDuration={1500}>
              {MIX.map((m) => <Cell key={m.key} fill={m.color} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="space-y-2 text-xs font-semibold text-slate-600">
        {MIX.map((m) => (
          <li key={m.key} className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full" style={{ background: m.color }} />{labels[m.key]} <b className="text-slate-900">{m.value}%</b></li>
        ))}
      </ul>
    </div>
  );
}
