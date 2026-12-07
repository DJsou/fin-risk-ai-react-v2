import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import AppLayout from './layouts/AppLayout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Auth from './pages/auth/Auth';
import Onboarding from './pages/onboarding/Onboarding';
import PublicPage from './pages/public/PublicPage';
import { PUBLIC } from './data/publicPages';
import { ADMIN_PAGES, DASH, ORG_MODULES } from './data/modules';

const PUBLIC_IDS = [...Object.keys(PUBLIC), 'resources', 'documentation', 'guides', 'articles', 'faq', 'pricing', 'contact'];
const AUTH = { login: 'login', register: 'register', 'forgot-password': 'forgot', 'reset-password': 'reset', 'verify-email': 'verify' };

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        {PUBLIC_IDS.map((id) => <Route key={id} path={id} element={<PublicPage id={id} />} />)}
        <Route path="*" element={<NotFound />} />
      </Route>
      {Object.entries(AUTH).map(([path, mode]) => <Route key={path} path={path} element={<Auth mode={mode} />} />)}
      <Route path="onboarding" element={<Navigate to="/onboarding/organization" replace />} />
      <Route path="onboarding/:step" element={<Onboarding />} />
      <Route path="app" element={<AppLayout />}>
        <Route index element={<DASH.C />} />
        {ORG_MODULES.map((g) => (
          <Route key={g.key} path={g.key}>
            <Route index element={<Navigate to={g.pages[0].path} replace />} />
            {g.pages.map((pg) => <Route key={pg.path} path={pg.path} element={<pg.C p={pg.p} />} />)}
          </Route>
        ))}
      </Route>
      <Route path="admin" element={<AppLayout admin />}>
        {ADMIN_PAGES.map((pg) => (pg.path ? <Route key={pg.path} path={pg.path} element={<pg.C p={pg.p} />} /> : <Route key="idx" index element={<pg.C p={pg.p} />} />))}
      </Route>
    </Routes>
  );
}
