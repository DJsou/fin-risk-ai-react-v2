import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { useT } from '../../i18n';

const PHOTOS = [
  [import.meta.env.BASE_URL + 'images/working-session.jpg', 'session', '58% 50%'],
  [import.meta.env.BASE_URL + 'images/analyst-tablet.jpg', 'tablet', '50% 40%'],
  [import.meta.env.BASE_URL + 'images/boardroom.jpg', 'board', '28% 50%'],
];

/** Three steps, each led by a real photo. */
export default function Journey() {
  const t = useT();
  const s = t.steps;
  return (
    <section id="journey" className="w w-bg w-section">
      <div className="w-wrap">
        <SectionHeading kicker={s.kicker} title={s.title} />
        <div className="w-steps">
          {s.items.map((it, n) => (
            <Reveal key={it.t} as="article" className="w-step">
              <img src={PHOTOS[n][0]} alt={t.photos[PHOTOS[n][1]]} loading="lazy" style={{ objectPosition: PHOTOS[n][2] }} />
              <em>{String(n + 1).padStart(2, '0')}</em>
              <h3>{it.t}</h3>
              <p>{it.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


