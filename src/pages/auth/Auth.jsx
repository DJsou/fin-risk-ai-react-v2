import { asset } from '../../utils/asset';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, User, KeyRound } from 'lucide-react';
import { useApp, useW } from '../../app/ctx';
import { useLang, useT } from '../../i18n';
import { log } from '../../services/store';

/* Titles and helper lines per screen, as "AR|EN". Sign-in uses the wording from the design (see i18n auth.*). */
const T = {
  login: ['تسجيل الدخول|Sign in', 'دخول تجريبي حسب الدور (بيانات DEMO)|Role-based demo sign-in (DEMO data)'],
  register: ['إنشاء حساب جديد|Create a new account', 'حساب تجريبي — لا يتم إرسال بيانات|Demo account — nothing is sent'],
  forgot: ['نسيت كلمة المرور|Forgot password', 'سنعرض رابط إعادة تعيين تجريبي|We will show a simulated reset link'],
  reset: ['إعادة تعيين كلمة المرور|Reset password', 'اختر كلمة مرور جديدة|Choose a new password'],
  verify: ['تأكيد البريد|Verify email', 'أدخل الرمز المرسل (تجريبي: 123456)|Enter the code (demo: 123456)'],
};
const tx = (s, lang) => s.split('|')[lang === 'ar' ? 0 : 1];
const DEMO_USERS = { admin: 'admin@demo-org.test', manager: 'manager@demo-org.test', viewer: 'viewer@demo-org.test', platform: 'platform@demo.test' };

const Google = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h5.9a5.05 5.05 0 0 1-2.19 3.31v2.75h3.54c2.07-1.91 3.25-4.72 3.25-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.54-2.75c-.98.66-2.24 1.05-3.74 1.05-2.88 0-5.31-1.95-6.18-4.56H2.16v2.84A11 11 0 0 0 12 23z" /><path fill="#FBBC05" d="M5.82 14.08A6.6 6.6 0 0 1 5.47 12c0-.72.13-1.42.35-2.08V7.08H2.16A11 11 0 0 0 1 12c0 1.77.43 3.45 1.16 4.92l3.66-2.84z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.07.56 4.21 1.65l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.16 7.08l3.66 2.84C6.69 7.33 9.12 5.38 12 5.38z" /></svg>
);
const Microsoft = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" /><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" /><rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" /><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" /></svg>
);

/** Shared split screen for sign-in, register and the password / verification steps. Simulated: no real authentication. */
export default function Auth({ mode }) {
  const { lang } = useLang(); const t = useT(); const a = t.auth; const w = useW();
  const { login, toast } = useApp(); const nav = useNavigate();
  const [v, setV] = useState({ email: '', password: '', confirm: '', name: '', code: '' });
  const [err, setErr] = useState({}); const [sent, setSent] = useState(false);
  const [show, setShow] = useState(false); const [remember, setRemember] = useState(false);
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

  /* one field: icon at the start, optional control (show/hide password) at the end, label kept for screen readers */
  const F = ({ k, label, type = 'text', dir, icon: Icon, autoComplete }) => {
    const isPw = type === 'password';
    return (
      <div className="au-field">
        <label className="au-sr" htmlFor={`au-${k}`}>{label}</label>
        <div className={`au-input${err[k] ? ' has-error' : ''}`}>
          <Icon size={22} strokeWidth={1.75} className="au-input__icon" aria-hidden="true" />
          <input id={`au-${k}`} type={isPw && show ? 'text' : type} value={v[k]} onChange={set(k)} dir={dir} placeholder={label} autoComplete={autoComplete} aria-invalid={err[k] ? 'true' : undefined} aria-describedby={err[k] ? `au-${k}-e` : undefined} />
          {isPw && (
            <button type="button" className="au-input__eye" onClick={() => setShow((s) => !s)} aria-label={show ? a.hidePw : a.showPw} aria-pressed={show}>
              {show ? <EyeOff size={22} strokeWidth={1.75} aria-hidden="true" /> : <Eye size={22} strokeWidth={1.75} aria-hidden="true" />}
            </button>
          )}
        </div>
        {err[k] && <span id={`au-${k}-e`} className="au-err" role="alert">{err[k]}</span>}
      </div>
    );
  };

  const title = mode === 'login' ? a.welcome : tx(T[mode][0], lang);
  const sub = mode === 'login' ? a.sub : tx(T[mode][1], lang);
  const submitLabel = mode === 'login' ? a.submit : tx(T[mode][0], lang);
  const social = (name) => () => toast(`${name}: ${a.demoSocial}`);

  return (
    <section className="au">
      <Link to="/" className="au__back" aria-label={a.toHome} title={a.toHome}><ArrowRight size={20} strokeWidth={2} aria-hidden="true" /></Link>
      <div className="au__form">
        <div className="au__card">
          <h1 className="au__title">{title}{mode === 'login' && <span aria-hidden="true"> 👋</span>}</h1>
          <p className="au__sub">{sub}</p>

          {sent ? (
            <p className="au__note">{lang === 'ar' ? 'رابط تجريبي:' : 'Simulated link:'} <Link to="/reset-password">/reset-password</Link></p>
          ) : (
            <form onSubmit={submit} noValidate>
              {mode === 'register' && <F k="name" label={a.name} icon={User} autoComplete="name" />}
              {!['reset', 'verify'].includes(mode) && <F k="email" label={a.email} type="email" dir="ltr" icon={Mail} autoComplete="email" />}
              {['login', 'register', 'reset'].includes(mode) && <F k="password" label={a.password} type="password" dir="ltr" icon={LockKeyhole} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />}
              {['register', 'reset'].includes(mode) && <F k="confirm" label={a.confirm} type="password" dir="ltr" icon={LockKeyhole} autoComplete="new-password" />}
              {mode === 'verify' && <F k="code" label={a.code} dir="ltr" icon={KeyRound} autoComplete="one-time-code" />}

              {mode === 'login' && (
                <div className="au__row">
                  <label className="au-check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /><span>{a.remember}</span></label>
                  <Link to="/forgot-password" className="au__link">{a.forgot}</Link>
                </div>
              )}

              <button type="submit" className="au-btn"><span>{submitLabel}</span><ArrowRight size={22} strokeWidth={1.75} className="au-btn__i" aria-hidden="true" /></button>
            </form>
          )}

          {mode === 'login' && (
            <>
              <div className="au__or"><span>{a.or}</span></div>
              <div className="au__social">
                <button type="button" className="au-soc" onClick={social('Microsoft')} aria-label={`${a.social} Microsoft`}><Microsoft /></button>
                <button type="button" className="au-soc" onClick={social('Google')} aria-label={`${a.social} Google`}><Google /></button>
              </div>
            </>
          )}

          <p className="au__switch">
            {mode === 'login' ? <>{a.noAccount} <Link to="/register">{a.create}</Link></> : <>{a.haveAccount} <Link to="/login">{a.signIn}</Link></>}
          </p>
        </div>
      </div>

      <aside className="au__art" aria-label="FinRisk AI">
        <img className="au__scene" src={asset('/images/brand/auth-scene.jpg')} alt="" width="1024" height="1024" />
        <div className="au__brand">
          <img className="au__logo" src={asset('/images/brand/auth-logo.png')} alt="" width="375" height="349" />
          <p className="au__name">FinRisk AI</p>
          <p className="au__slogan">{t.brand.slogan}</p>
        </div>
      </aside>
    </section>
  );
}
