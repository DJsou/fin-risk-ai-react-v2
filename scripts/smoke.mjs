import { createServer } from 'vite';
const store = {};
globalThis.window = globalThis;
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => delete store[k] };
globalThis.location = { search: '', pathname: '/' };
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const React = (await import('react')).default;
const { renderToString } = await import('react-dom/server');
const { StaticRouter } = await import('react-router-dom/server.js');
const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
const { LanguageProvider } = await vite.ssrLoadModule('/src/i18n/index.jsx');
const { AppProvider } = await vite.ssrLoadModule('/src/app/ctx.jsx');
const { ORG_MODULES, ADMIN_PAGES } = await vite.ssrLoadModule('/src/data/modules.jsx');
const { PUBLIC } = await vite.ssrLoadModule('/src/data/publicPages.js');
const routes = ['/', ...Object.keys(PUBLIC), 'resources', 'documentation', 'guides', 'articles', 'faq', 'pricing', 'contact'].map((r) => (r.startsWith('/') ? r : '/' + r));
routes.push('/login', '/register', '/forgot-password', '/reset-password', '/verify-email', '/nonexistent');
['organization', 'profile', 'industry', 'workspace', 'plan', 'wizard'].forEach((s) => routes.push('/onboarding/' + s));
const org = ['/app'];
ORG_MODULES.forEach((g) => g.pages.forEach((p) => org.push(`/app/${g.key}/${p.path}`)));
const adm = ADMIN_PAGES.map((p) => '/admin' + (p.path ? '/' + p.path : ''));
const render = (url, user, lang) => {
  store['frai.user'] = user ? JSON.stringify(user) : 'null'; store['frai.lang'] = JSON.stringify(lang);
  const el = React.createElement(StaticRouter, { location: url }, React.createElement(LanguageProvider, null, React.createElement(AppProvider, null, React.createElement(App))));
  return renderToString(el);
};
let ok = 0, fail = [];
const U = { org: { role: 'admin', email: 'a@x.test', org: 'org1', name: 'a' }, viewer: { role: 'viewer', email: 'v@x.test', org: 'org1', name: 'v' }, plat: { role: 'platform', email: 'p@x.test', org: 'platform', name: 'p' } };
for (const lang of ['ar', 'en']) {
  for (const r of routes) try { const h = render(r, U.org, lang); if (h.length < 500) throw new Error('empty'); ok++; } catch (e) { fail.push(`${lang} ${r}: ${e.message.slice(0, 120)}`); }
  for (const r of org) try { const h = render(r, U.org, lang); if (h.length < 1500) throw new Error('too small ' + h.length); ok++; } catch (e) { fail.push(`${lang} ${r}: ${e.message.slice(0, 120)}`); }
  for (const r of org.slice(0, 40)) try { render(r, U.viewer, lang); ok++; } catch (e) { fail.push(`viewer ${r}: ${e.message.slice(0, 120)}`); }
  for (const r of adm) try { const h = render(r, U.plat, lang); if (h.length < 1500) throw new Error('too small'); ok++; } catch (e) { fail.push(`${lang} ${r}: ${e.message.slice(0, 120)}`); }
}
console.log('rendered OK:', ok, 'failed:', fail.length); fail.slice(0, 20).forEach((f) => console.log(f));
console.log('routes: public/auth/onboarding', routes.length, 'org', org.length, 'admin', adm.length);
await vite.close();
