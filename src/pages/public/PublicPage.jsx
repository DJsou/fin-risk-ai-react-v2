import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useLang } from '../../i18n';
import { PUBLIC, RES_LISTS } from '../../data/publicPages';
import { AreaC, BarC, Matrix, PieC } from '../../components/app/Kit';
import { FIN_SERIES, FIN_YEARS, SEEDS } from '../../data/seed';
import Pricing from '../../components/sections/Pricing';
import Contact from './Contact';

const pick = (s, lang) => s.split('|')[lang === 'ar' ? 0 : 1];
const split = (s, lang) => pick(s, lang).split('~');
const WRAP = 'bg-gradient-to-b from-ink-950 via-brand-900 to-ink-950 pt-32 pb-16';
function Viz({ kind }) {
  const d = FIN_YEARS.map((y, i) => ({ x: String(y), index: FIN_SERIES.riskIdx[i], exposure: FIN_SERIES.exposure[i] }));
  const light = 'rounded-3xl bg-white p-5 text-brand-900 shadow-card';
  if (kind === 'trend') return <div className={light}><AreaC data={d} keys={['index', 'exposure']} h={240} /></div>;
  if (kind === 'bars') return <div className={light}><BarC data={d} keys={['index', 'exposure']} h={240} /></div>;
  if (kind === 'donut') return <div className={light}><PieC data={[{ name: 'Critical', value: 3, color: '#ef4444' }, { name: 'High', value: 4, color: '#f59e0b' }, { name: 'Medium', value: 6, color: '#4f9bff' }, { name: 'Low', value: 5, color: '#19d3a8' }]} /></div>;
  if (kind === 'matrix') return <div className={light}><Matrix risks={SEEDS.risks} /></div>;
  return null;
}
function Accordion({ items, lang }) {
  const [o, setO] = useState(0);
  return <div className="mx-auto max-w-3xl space-y-3">{items.map((it, i) => { const [q, a] = split(it, lang); return <div key={i} className="rounded-2xl bg-white text-brand-900 shadow-card"><button className="flex w-full items-center justify-between p-5 text-start font-bold" aria-expanded={o === i} onClick={() => setO(o === i ? -1 : i)}>{q}<ChevronDown className={`transition ${o === i ? 'rotate-180' : ''}`} size={18} /></button>{o === i && <p className="px-5 pb-5 text-slate-600">{a}</p>}</div>; })}</div>;
}
export default function PublicPage({ id }) {
  const { lang } = useLang();
  const P = PUBLIC[id]; const list = RES_LISTS[id];
  const title = P ? pick(P.t, lang) : { resources: pick('الموارد|Resources', lang), documentation: pick('الوثائق|Documentation', lang), guides: pick('الأدلة|Guides', lang), articles: pick('المقالات|Articles', lang), faq: pick('الأسئلة الشائعة|FAQ', lang), pricing: pick('الأسعار|Pricing', lang), contact: pick('اتصل بنا|Contact', lang) }[id];
  return (
    <>
      <section className={WRAP}><div className="container-x grid items-center gap-10 lg:grid-cols-2"><div><p className="kicker">Fin Risk AI</p><h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>{P && <p className="mt-4 text-lg text-white/75">{pick(P.s, lang)}</p>}<div className="mt-6 flex gap-3"><Link to="/login" className="rounded-full bg-accent-grad px-6 py-3 text-sm font-bold text-[#03231f]">{lang === 'ar' ? 'جرّب العرض' : 'Try the demo'}</Link><Link to="/contact" className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold">{lang === 'ar' ? 'تواصل معنا' : 'Contact us'}</Link></div></div>{P && <Viz kind={P.viz} />}</div></section>
      <section className="bg-brand-50 py-16 text-brand-900"><div className="container-x">
        {P && <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{P.pts.map((x, i) => { const [a, b] = split(x, lang); return <div key={i} className="rounded-2xl border border-brand-100 bg-white p-6 shadow-card"><span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/15 font-extrabold text-brand-700">{i + 1}</span><h3 className="mt-4 font-extrabold">{a}</h3><p className="mt-1 text-sm text-slate-600">{b}</p></div>; })}</div>}
        {id === 'about' && <div className="mt-8 grid gap-4 sm:grid-cols-3">{[['500+', 'DEMO'], ['99.9%', 'uptime (DEMO)'], ['109+', 'countries (DEMO)']].map(([n, l]) => <div key={n} className="rounded-2xl bg-white p-6 text-center shadow-card"><p className="text-3xl font-extrabold text-brand-700">{n}</p><p className="text-sm text-slate-500">{l}</p></div>)}</div>}
        {id === 'resources' && <div className="grid gap-4 sm:grid-cols-2">{list.map(([l, to]) => <Link key={to} to={to} className="rounded-2xl bg-white p-6 text-lg font-extrabold shadow-card hover:-translate-y-1 transition">{pick(l, lang)}</Link>)}</div>}
        {['documentation', 'guides', 'articles'].includes(id) && <Accordion items={list} lang={lang} />}
        {id === 'faq' && <Accordion items={list} lang={lang} />}
        {id === 'contact' && <Contact />}
      </div></section>
      {id === 'pricing' && <Pricing />}
    </>
  );
}
