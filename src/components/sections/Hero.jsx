import { asset } from '../../utils/asset';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Btn from '../ui/Btn';
import { useT } from '../../i18n';

/**
 * Landing hero: one full-bleed background (public/images/brand/hero-bg.webp: glass towers, trees, the laptop with the
 * risk dashboard and shield standing on the street table, and the green light wave) running behind the transparent header.
 * The copy, the gold button and the stats card are live text on top.
 */
export default function Hero() {
  const t = useT();
  return (
    <section id="top" className="w w-hero">
      <div className="w-hero__bg" role="img" aria-label="FinRisk AI risk analytics dashboard on a laptop in front of glass towers">
        <picture>
          <source media="(max-width: 1023px)" srcSet={asset('/images/brand/hero-phone.webp')} type="image/webp" />
          <source srcSet={asset('/images/brand/hero-bg.webp')} type="image/webp" />
          <img className="w-hero__layer" src={asset('/images/brand/hero-bg.jpg')} alt="" width="1344" height="756" fetchpriority="high" />
        </picture>
      </div>
      <div className="w-hero__grid">
        <div className="w-hero__panel">
          <h1>
            <span className="w-hero__title1">{t.hero.title1}</span>
            <span>{t.hero.title2}</span>
          </h1>
          <p>{t.hero.text}</p>
          <Btn as={Link} to="/login">{t.hero.cta1}<span className="w-hero__arrow" aria-hidden="true"><ArrowRight size={18} className="w-flip" /></span></Btn>
        </div>
      </div>
      <div className="w-hero__stats">
        <ul>
          {t.hero.stats.map((s) => <li key={s.l}><b>{s.v}</b><span>{s.l}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
