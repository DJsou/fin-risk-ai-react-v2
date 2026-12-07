import { useState } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Languages, LogOut, Menu, X } from 'lucide-react';
import Logo from '../components/art/Logo';
import { ROLES, useApp, useL, useW } from '../app/ctx';
import { useLang } from '../i18n';
import { ADMIN_PAGES, DASH, ORG_MODULES } from '../data/modules';

/** Shared shell for the organization app (/app) and platform admin (/admin). */
export default function AppLayout({ admin }) {
  const { user, logout } = useApp(); const L = useL(); const w = useW(); const { toggle } = useLang(); const loc = useLocation(); const [open, setOpen] = useState(false);
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  if (admin && user.role !== 'platform') return <Navigate to="/app" replace />;
  if (!admin && user.role === 'platform') return <Navigate to="/admin" replace />;
  const link = ({ isActive }) => `block rounded-lg px-3 py-1.5 text-sm ${isActive ? 'bg-brand-500/20 font-bold text-brand-300' : 'text-white/70 hover:bg-white/10'}`;
  const cur = admin ? ADMIN_PAGES.find((p) => loc.pathname === `/admin${p.path ? `/${p.path}` : ''}`)?.label : ORG_MODULES.flatMap((g) => g.pages.map((p) => ({ ...p, g }))).find((p) => loc.pathname === `/app/${p.g.key}/${p.path}`) ;
  const title = admin ? cur : cur ? { ar: `${cur.g.label.ar} — ${cur.label.ar}`, en: `${cur.g.label.en} — ${cur.label.en}` } : DASH.label;
  const nav = (
    <nav className="space-y-4 p-4" aria-label="App">
      {admin ? ADMIN_PAGES.map((p) => <NavLink key={p.path} end to={`/admin${p.path ? `/${p.path}` : ''}`} className={link} onClick={() => setOpen(false)}>{L(p.label)}</NavLink>) : (<>
        <NavLink end to="/app" className={link} onClick={() => setOpen(false)}>{L(DASH.label)}</NavLink>
        {ORG_MODULES.map((g) => (
          <details key={g.key} open={loc.pathname.startsWith(`/app/${g.key}/`)}><summary className="flex cursor-pointer items-center gap-2 px-3 py-1.5 text-sm font-bold text-white"><g.icon size={15} />{L(g.label)}</summary>
            <div className="ms-3 mt-1 border-s border-white/10 ps-2">{g.pages.map((p) => <NavLink key={p.path} to={`/app/${g.key}/${p.path}`} className={link} onClick={() => setOpen(false)}>{L(p.label)}</NavLink>)}</div></details>))}</>)}
    </nav>
  );
  return (
    <div className="flex min-h-screen bg-slate-100 text-brand-900">
      <aside className={`fixed inset-y-0 start-0 z-40 w-72 overflow-y-auto bg-ink-900 text-white transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full'}`}><div className="p-4"><Link to="/"><Logo className="h-8" subtitle={false} /></Link></div>{nav}</aside>
      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur no-print">
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="menu">{open ? <X /> : <Menu />}</button>
          <h1 className="truncate text-lg font-extrabold">{L(title)}</h1>
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-700">DEMO</span>
          <div className="ms-auto flex items-center gap-2 text-sm"><span className="hidden rounded-full bg-brand-100 px-3 py-1 font-semibold sm:inline">{L(ROLES[user.role])}</span><button onClick={toggle} className="rounded-full border border-slate-300 p-2" aria-label="language"><Languages size={15} /></button><button onClick={logout} className="rounded-full border border-slate-300 px-3 py-1.5 font-semibold"><LogOut size={14} className="me-1 inline" />{w('logout')}</button></div>
        </header>
        <main className="p-4 lg:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
