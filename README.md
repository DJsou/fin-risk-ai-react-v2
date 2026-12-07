# Fin Risk AI — React landing page (frontend only)

React 18 + Vite 5 + Tailwind CSS 3 + React Router 6 + Recharts + Lucide. JavaScript (ES6+), no backend.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build
```
Node 18+ required.

## Structure
```
src/
  components/
    art/       Logo, Skyline (parallax city), ShieldVisual, NetworkBg
    charts/    RiskTrendChart, RiskDonut (Recharts), Spark (SVG)
    layout/    Navbar (+mobile menu), Footer, LanguageSwitcher
    sections/  Hero, HeroDashboard, HeroTiles, Trusted, ProductShowcase (+DashboardPreview),
               Capabilities, Intelligence, VideoDemo, Testimonials, Pricing, FAQ, AssistantFab
    ui/        Button, Reveal, Counter, SectionHeading, Modal, Loader, Arrow
  data/        demo.js (fictional data), features.js, navigation.js
  hooks/       useInView, useCounter, useParallax, useScrollSpy, useScrolled, useTypewriter, useLocalStorage
  i18n/        ar.js, en.js, index.jsx (LanguageProvider, useT, useLang)
  layouts/     PublicLayout
  pages/       Home, Login (simulated), NotFound
  styles/      index.css (Tailwind layers + animation system)
  utils/       cn, format, scroll
```

## Language / RTL
Arabic is the default. The choice is stored in localStorage (`frai.lang`) and sets `<html lang dir>`.
Layout uses logical Tailwind utilities (`ms-`, `pe-`, `start-`, `rtl:`) so the same markup serves both directions.
All copy lives in `src/i18n/*.js`; both files have identical key shapes.

## Animations
Scroll reveals (IntersectionObserver + CSS), animated counters, rAF-throttled hero parallax (CSS variable),
floating/glowing elements, animated Recharts, mobile-menu transitions, splash loader.
All respect `prefers-reduced-motion`.

## Simulated functionality (nothing is real)
| Feature | Behaviour |
|---|---|
| Login | Any email/password; stores `frai.session` in localStorage |
| Pricing "Choose plan" | Stores `frai.plan` in localStorage, no payment |
| Newsletter | Stores emails in `frai.newsletter` locally |
| AI assistant | Canned replies after a typing delay |
| Stress-test slider | Local formula in `Intelligence.jsx` |
| Dashboard preview, KPIs, charts | Fictional data in `src/data/demo.js` |
| Demo video | Placeholder player modal |
| Client logos / testimonials | Fictional |

## Backend-ready
Replace `src/data/demo.js` exports with fetchers (e.g. a `src/services/` layer) and swap the localStorage calls
in `Login`, `Pricing`, `Footer` for API calls. Components already receive plain data shaped like API responses.

## Hero imagery
The skyline is procedural SVG (`components/art/Skyline.jsx`). To use a photo, replace the two `<Skyline>` layers in `Hero.jsx`
with `<img>` layers and keep the `hero-layer` class and `--speed` variables for parallax.

---
## V1 additions (full demo app)
Routes: public pages (`/platform`, `/solutions`, … `/contact`), auth (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`), onboarding (`/onboarding/:step`, 6 steps), organization app (`/app/*`, 11 modules / 82 routes, registry in `src/data/modules.jsx`), platform admin (`/admin/*`, 10 pages).

**Demo sign-in:** `/login` → quick buttons for Organization Admin, Risk Manager, Viewer, Platform Admin (Viewer is read-only; Platform Admin lands in `/admin`).
**Persistence:** per-organization collections in localStorage (`frai.<org>.<collection>`); Settings → General resets them.
**Calculations** (`src/utils/calc.js`, deterministic): score = P×I; residual = inherent×(1−control%); appetite utilization = residual total / limit; forecast = least-squares regression; scenario = shocks on a fixed financial base.
**AI Assistant** is SIMULATED, rule-based and read-only (it only appends to its own chat log).

## Tests actually run
- `npm run build` — passes.
- `npm run smoke` — server-renders every route (AR + EN, several roles) and checks nothing throws / renders empty.
Not run: real-browser interaction tests (CRUD dialogs, validation, charts sizing, print-to-PDF, visual RTL review).


---
## v2 — warm home redesign
- **Look:** warm white canvas, clean gold buttons, full-screen real photos only (`public/images/`), lots of space. Styles: `src/styles/warm.css` (plain CSS, scoped under `.w`).
- **Fonts:** English + French = Inter. Arabic = IBM Plex Sans Arabic (headings) + Noto Sans Arabic (body). Loaded from Google Fonts in `index.html`.
- **Languages:** AR / EN / FR. French (`src/i18n/fr.js`) covers the whole public site; untranslated app screens fall back to English.
- **One motion:** only `.rise` (soft fade-up on scroll, `Reveal` component). No loader, parallax, marquee, counters, glow, float or carousel on the public site.
- **Home order:** Hero (photo) · Stats · Platform · Capabilities · Intelligence (half-screen photo) · How it works (3 photos) · Testimonials · Pricing · FAQ · Closing CTA (photo).
- Photo replacement: swap files in `public/images/` keeping the names.
