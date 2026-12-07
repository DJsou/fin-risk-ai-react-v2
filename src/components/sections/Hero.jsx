import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Btn from '../ui/Btn';
import Reveal from '../ui/Reveal';
import { useT } from '../../i18n';
import { scrollToId } from '../../utils/scroll';

/** Headline line split into words; each word rises out of a mask (CSS stagger via --i). */
function Line({ text, start }) {
  return (
    <span className="w-ttl" aria-hidden="true">
      {text.split(' ').map((w, i) => (
        <span className="w-ttl__w" key={i}><span style={{ '--i': start + i }}>{w}</span>{' '}</span>
      ))}
    </span>
  );
}

/** One full-screen real photo. Text sits on a dark scrim at the bottom-start. No decoration, one fade-up. */
export default function Hero() {
  const t = useT();
  return (
    <section id="top" className="w w-hero">
      <img className="w-hero__img" src={import.meta.env.BASE_URL + "images/hero-skyline.jpg"} alt={t.photos.skyline} fetchpriority="high" />
      <div className="w-hero__shade" aria-hidden="true" />
      <div className="w-wrap w-hero__inner">
        <Reveal>
          <span className="w-hero__tag">{t.hero.badge}</span>
          <h1 className="w-hero__title" aria-label={`${t.hero.title1} ${t.hero.title2}`}>
            <Line text={t.hero.title1} start={0} />
            <em><Line text={t.hero.title2} start={t.hero.title1.split(' ').length} /></em>
          </h1>
          <p>{t.hero.text}</p>
          <div className="w-hero__cta">
            <Btn as={Link} to="/login">{t.hero.cta1}<ArrowRight size={18} className="w-flip" aria-hidden="true" /></Btn>
            <Btn variant="glass" onClick={() => scrollToId('features')}>{t.hero.cta2}</Btn>
          </div>
          <ul className="w-hero__points">
            {t.hero.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

