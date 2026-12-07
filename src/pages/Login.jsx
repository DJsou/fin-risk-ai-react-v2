import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button';
import Skyline from '../components/art/Skyline';
import useLocalStorage from '../hooks/useLocalStorage';
import { useT } from '../i18n';

/** SIMULATED sign-in: stores a fake session in localStorage. No real authentication. */
export default function Login() {
  const t = useT();
  const l = t.login;
  const [params] = useSearchParams();
  const [session, setSession] = useLocalStorage('frai.session', null);
  const [plan] = useLocalStorage('frai.plan', null);
  const [email, setEmail] = useState('');
  const inputCls = 'mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition placeholder:text-white/40 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30';

  return (
    <section className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-gradient-to-b from-brand-800 to-ink-950 px-5 py-28">
      <Skyline variant="near" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 w-full opacity-40" />
      <div className="glass-dark w-full max-w-md rounded-[28px] p-8 sm:p-10">
        {session ? (
          <div className="text-center">
            <CheckCircle2 size={56} className="mx-auto text-brand-400" aria-hidden="true" />
            <h1 className="mt-4 text-2xl font-extrabold">{l.doneTitle}</h1>
            <p className="mt-2 text-white/70">{session.email}</p>
            {(params.get('plan') || plan) && <p className="mt-2 text-sm text-brand-300">{t.pricing.selected} {params.get('plan') ?? plan?.id}</p>}
            <p className="mt-4 text-sm text-white/60">{l.doneText}</p>
            <Button variant="ghost" className="mt-6" onClick={() => setSession(null)}>{l.logout}</Button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSession({ email, at: Date.now() }); }}>
            <h1 className="text-3xl font-extrabold">{l.title}</h1>
            <p className="mt-1 text-white/70">{l.sub}</p>
            <label className="mt-6 block text-sm font-semibold">{l.email}<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} placeholder="name@company.com" dir="ltr" /></label>
            <label className="mt-4 block text-sm font-semibold">{l.password}<input required type="password" minLength={4} className={inputCls} placeholder="••••••••" dir="ltr" /></label>
            <Button className="mt-6 w-full" size="lg">{l.btn}</Button>
            <p className="mt-4 rounded-xl bg-brand-500/10 p-3 text-xs text-brand-300">{l.notice}</p>
          </form>
        )}
        <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"><ArrowLeft size={16} className="rtl:-scale-x-100" aria-hidden="true" />{l.back}</Link>
      </div>
    </section>
  );
}
