import { asset } from '../../utils/asset';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Btn from '../ui/Btn';
import Reveal from '../ui/Reveal';
import { useT } from '../../i18n';

/** Copy + checklist on one side, a large real photo on the other. */
export default function Platform() {
  const t = useT();
  const p = t.product;
  return (
    <section id="features" className="w w-paper w-section">
      <div className="w-wrap w-duo">
        <Reveal>
          <span className="w-kicker">{p.kicker}</span>
          <h2 className="w-h2">{p.title}</h2>
          <p className="w-lead">{p.text}</p>
          <ul className="w-checks">
            {p.checklist.map((c) => <li key={c}><i><Check size={15} strokeWidth={2.6} aria-hidden="true" /></i>{c}</li>)}
          </ul>
          <Btn as={Link} to="/platform">{p.cta}</Btn>
        </Reveal>
        <Reveal as="figure" className="w-photo w-photo--wide">
          <img src={asset('/images/trading-desk.jpg')} alt={t.photos.desk} loading="lazy" />
          <figcaption className="w-note"><b>{p.badgeValue}</b><span>{p.badgeText}</span></figcaption>
        </Reveal>
      </div>
    </section>
  );
}
