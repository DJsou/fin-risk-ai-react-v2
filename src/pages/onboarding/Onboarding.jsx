import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../app/ctx';
import { useLang } from '../../i18n';
import useLocalStorage from '../../hooks/useLocalStorage';
import { FormDialog } from '../../components/app/Kit';
import Logo from '../../components/art/Logo';

export const STEPS = [
  { id: 'organization', t: 'إنشاء المؤسسة|Create organization', f: [{ k: 'name', label: 'Name', required: true, wide: true }, { k: 'country', label: 'Country', required: true, def: 'DZ' }] },
  { id: 'profile', t: 'ملف المؤسسة|Organization profile', f: [{ k: 'size', label: 'Employees', type: 'number', min: 1, max: 100000, required: true, def: 50 }, { k: 'website', label: 'Website', required: true, def: 'example.com' }, { k: 'about', label: 'About', type: 'textarea', wide: true }] },
  { id: 'industry', t: 'اختيار القطاع|Industry selection', f: [{ k: 'industry', label: 'Industry', type: 'select', options: ['Banking', 'Insurance', 'Energy', 'Retail', 'Logistics', 'Other'], def: 'Banking' }] },
  { id: 'workspace', t: 'إعداد مساحة العمل|Workspace setup', f: [{ k: 'workspace', label: 'Workspace name', required: true, def: 'main' }, { k: 'currency', label: 'Currency', type: 'select', options: ['USD', 'EUR', 'DZD', 'AED'], def: 'USD' }] },
  { id: 'plan', t: 'اختيار الخطة|Plan selection', f: [{ k: 'plan', label: 'Plan', type: 'select', options: ['free', 'pro', 'enterprise'], def: 'pro' }] },
  { id: 'wizard', t: 'معالج البدء|Onboarding wizard', f: [{ k: 'goal', label: 'Main goal', type: 'select', options: ['Risk register', 'Financial analysis', 'Stress testing'], def: 'Risk register' }, { k: 'import', label: 'Load DEMO data?', type: 'select', options: ['yes', 'no'], def: 'yes' }] },
];
export default function Onboarding() {
  const { step } = useParams(); const { lang } = useLang(); const { user, toast } = useApp(); const nav = useNavigate(); const [data, setData] = useLocalStorage('frai.onboarding', {});
  const i = STEPS.findIndex((s) => s.id === step);
  if (!user) return <Navigate to="/login" replace />;
  if (i < 0) return <Navigate to="/onboarding/organization" replace />;
  const s = STEPS[i];
  return (
    <section className="grid min-h-screen place-items-center bg-gradient-to-b from-brand-800 to-ink-950 px-5 py-20"><div className="w-full max-w-lg rounded-3xl bg-white p-8 text-brand-900">
      <Logo className="h-8" subtitle={false} />
      <div className="my-5 flex gap-1">{STEPS.map((x, j) => <Link key={x.id} to={`/onboarding/${x.id}`} className={`h-1.5 flex-1 rounded-full ${j <= i ? 'bg-brand-500' : 'bg-slate-200'}`} aria-label={x.id} />)}</div>
      <p className="text-xs font-bold text-slate-500">{i + 1}/{STEPS.length}</p><h1 className="mb-4 text-2xl font-extrabold">{s.t.split('|')[lang === 'ar' ? 0 : 1]}</h1>
      <FormDialog key={s.id} inline title="" fields={s.f} initial={data} onClose={() => {}} onSubmit={(v) => { setData({ ...data, ...v }); if (i === STEPS.length - 1) { toast('Workspace ready'); nav('/app'); } else nav(`/onboarding/${STEPS[i + 1].id}`); }} />
    </div></section>
  );
}
