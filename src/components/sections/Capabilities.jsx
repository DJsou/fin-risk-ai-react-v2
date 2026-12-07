import { FileText, Bot, BarChart3, Scale, ShieldCheck, TrendingUp } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { useT } from '../../i18n';

const ITEMS = [
  ['analysis', ShieldCheck], ['register', FileText], ['forecast', TrendingUp],
  ['scenario', Scale], ['assistant', Bot], ['reports', BarChart3],
];

/** Six modules in a quiet 3x2 grid. */
export default function Capabilities() {
  const t = useT().cap;
  return (
    <section id="product" className="w w-sand w-section">
      <div className="w-wrap">
        <SectionHeading center kicker={t.kicker} title={t.title} text={t.text} />
        <div className="w-grid3">
          {ITEMS.map(([id, Icon]) => (
            <Reveal key={id} as="article" className="w-card">
              <span className="w-card__icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
              <h3>{t.items[id].t}</h3>
              <p>{t.items[id].d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
