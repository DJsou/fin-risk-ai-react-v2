import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Logo from '../../components/art/Logo';
import Skyline from '../../components/art/Skyline';
import { ROLES, useApp, useL, useW } from '../../app/ctx';
import { useLang } from '../../i18n';
import { log } from '../../services/store';

const T = {
  login: ['تسجيل الدخول|Sign in', 'دخول تجريبي حسب الدور (بيانات DEMO)|Role-based demo sign-in (DEMO data)'], register: ['إنشاء حساب|Create account', 'حساب تجريبي — لا يتم إرسال بيانات|Demo account — nothing is sent'],
  forgot: ['نسيت كلمة المرور|Forgot password', 'سنعرض رابط إعادة تعيين تجريبي|We will show a simulated reset link'], reset: ['إعادة تعيين كلمة المرور|Reset password', 'اختر كلمة مرور جديدة|Choose a new password'], verify: ['تأكيد البريد|Verify email', 'أدخل الرمز المرسل (تجريبي: 123456)|Enter the code (demo: 123456)'],
};
const tx = (s, i, lang) => s.split('|')[lang === 'ar' ? 0 : 1];
const DEMO_USERS = { admin: 'admin@demo-org.test', manager: 'manager@demo-org.test', viewer: 'viewer@demo-org.test', platform: 'platform@demo.test' };
const cls = 'mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40 focus:border-brand-400';

export default function Auth({ mode }) {
  const { lang } = useLang(); const w = useW(); const L = useL(); const { login, toast } = useApp(); const nav = useNavigate(); const [sp] = useSearchParams();
  const [v, setV] = useState({ email: '', password: '', confirm: '', name: '', code: '' }); const [err, setErr] = useState({}); const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault(); const er = {};
    if (mode !== 'reset' && mode !== 'verify' && !/^\S+@\S+\.\S+$/.test(v.email)) er.email = w('invalidEmail');
    if (['login', 'register', 'reset'].includes(mode) && v.password.length < 8) er.password = w('short');
    if (['register', 'reset'].includes(mode) && v.confirm !== v.password) er.confirm = w('mismatch');
    if (mode === 'register' && !v.name.trim()) er.name = w('required');
    if (mode === 'verify' && v.code !== '123456') er.code = '123456';
    setErr(er); if (Object.keys(er).length) return;
    if (mode === 'login') { const role = Object.keys(DEMO_USERS).find((r) => DEMO_USERS[r] === v.email) || 'viewer'; login(role, v.email); log(v.email, 'Signed in'); nav(role === 'platform' ? '/admin' : '/app'); }
    else if (mode === 'register') { login('admin', v.email); toast('OK'); nav('/verify-email'); }
    else if (mode === 'forgot') setSent(true);
    else if (mode === 'reset') { toast(w('saved')); nav('/login'); }
    else nav('/onboarding/organization');
  };
  const quick = (role) => { login(role, DEMO_USERS[role]); nav(role === 'platform' ? '/admin' : '/app'); };
  const F = ({ k, label, type = 'text', dir }) => <label className="mt-4 block text-sm font-semibold">{label}<input type={type} value={v[k]} onChange={set(k)} dir={dir} className={cls} />{err[k] && <span className="text-xs text-red-300">{err[k]}</span>}</label>;
  return (
    <section className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-gradient-to-b from-brand-800 to-ink-950 px-5 py-24">
      <Skyline variant="near" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 w-full opacity-40" />
      <div className="glass-dark w-full max-w-md rounded-[28px] p-8"><Link to="/"><Logo className="h-9" subtitle={false} /></Link>
        <h1 className="mt-5 text-3xl font-extrabold">{tx(T[mode][0], 0, lang)}</h1><p className="mt-1 text-sm text-white/70">{tx(T[mode][1], 0, lang)}</p>
        {sent ? <p className="mt-6 rounded-xl bg-brand-500/10 p-4 text-sm text-brand-300">{lang === 'ar' ? 'رابط تجريبي:' : 'Simulated link:'} <Link className="underline" to="/reset-password">/reset-password</Link></p> : (
          <form onSubmit={submit} noValidate>
            {mode === 'register' && <F k="name" label={lang === 'ar' ? 'الاسم' : 'Full name'} />}
            {!['reset', 'verify'].includes(mode) && <F k="email" label={w('email')} type="email" dir="ltr" />}
            {['login', 'register', 'reset'].includes(mode) && <F k="password" label={w('password')} type="password" dir="ltr" />}
            {['register', 'reset'].includes(mode) && <F k="confirm" label={lang === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm password'} type="password" dir="ltr" />}
            {mode === 'verify' && <F k="code" label={lang === 'ar' ? 'الرمز' : 'Code'} dir="ltr" />}
            <button className="mt-6 w-full rounded-full bg-accent-grad py-3 font-bold text-[#03231f]">{tx(T[mode][0], 0, lang)}</button>
          </form>)}
        {mode === 'login' && <div className="mt-5"><p className="mb-2 text-xs text-white/60">{lang === 'ar' ? 'دخول سريع (DEMO):' : 'Quick demo sign-in:'}</p><div className="grid grid-cols-2 gap-2">{Object.keys(ROLES).map((r) => <button key={r} onClick={() => quick(r)} className="rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-bold hover:bg-white/15">{L(ROLES[r])}</button>)}</div>{sp.get('plan') && <p className="mt-3 text-xs text-brand-300">Plan: {sp.get('plan')}</p>}</div>}
        <div className="mt-5 flex flex-wrap gap-4 text-sm text-white/70">{mode !== 'login' && <Link to="/login" className="underline">{lang === 'ar' ? 'دخول' : 'Sign in'}</Link>}{mode === 'login' && <><Link to="/register" className="underline">{lang === 'ar' ? 'حساب جديد' : 'Register'}</Link><Link to="/forgot-password" className="underline">{lang === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot password?'}</Link></>}</div>
      </div>
    </section>
  );
}
