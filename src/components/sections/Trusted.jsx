import Reveal from '../ui/Reveal';
import { CLIENTS } from '../../data/demo';
import { formatNumber } from '../../utils/format';
import { useT } from '../../i18n';

/** Client names drifting under the hero (demo brands), then four proof numbers. */
export default function Trusted() {
  const t = useT();
  const names = CLIENTS.slice(0, 6);
  return (
    <section id="trusted" className="w w-bg w-section">
      <div className="w-wrap">
        <Reveal className="w-trusted">
          <p>{t.trusted.title}</p>
          <div className="w-marquee" dir="ltr">
            <ul className="w-marquee__track">
              {[0, 1].map((copy) => names.map((c) => <li key={`${copy}-${c}`} aria-hidden={copy === 1 ? 'true' : undefined}>{c}</li>))}
            </ul>
          </div>
          <small>{t.trusted.sub}</small>
        </Reveal>
        <Reveal>
          <dl className="w-stats">
            {t.stats.map((s) => (
              <div key={s.label} className="w-stat">
                <b>{formatNumber(s.value, s.decimals || 0)}{s.suffix}</b>
                <dt>{s.label}</dt>
                <dd>{s.desc}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
