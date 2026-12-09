import { asset } from '../../utils/asset';
import { Link } from 'react-router-dom';
import Btn from '../ui/Btn';
import Reveal from '../ui/Reveal';
import { useT } from '../../i18n';

/** Half-screen real photo (full viewport height) next to the AI story. */
export default function Intelligence() {
  const t = useT();
  const i = t.intel;
  return (
    <section id="intelligence" className="w w-split">
      <div className="w-split__photo">
        <img src={asset('/images/sunlit-towers.jpg')} alt={t.photos.sunlit} loading="lazy" />
      </div>
      <Reveal className="w-split__copy">
        <span className="w-kicker">{i.kicker}</span>
        <h2 className="w-h2">{i.title}</h2>
        <p className="w-lead">{i.text}</p>
        <ol className="w-rows">
          {i.features.map((f, n) => (
            <li key={f.t}><em>{String(n + 1).padStart(2, '0')}</em><b>{f.t}</b><span>{f.d}</span></li>
          ))}
        </ol>
        <Btn as={Link} to="/ai-intelligence">{i.cta}</Btn>
      </Reveal>
    </section>
  );
}
