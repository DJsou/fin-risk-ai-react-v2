import Reveal from '../ui/Reveal';
import { CLIENTS } from '../../data/demo';
import { formatNumber } from '../../utils/format';
import { useT } from '../../i18n';

/** Four proof numbers (static) and a quiet line of client names. */
export default function Trusted() {
  const t = useT();
  return (
    <section id="trusted" className="w w-bg w-section">
      <div className="w-wrap">
        <Reveal>
          <dl className="w-stats">
            {t.stats.map((s) => (
              <div key={s.label} className="w-stat">
                <b>{s.prefix}{formatNumber(s.value, s.decimals || 0)}{s.suffix}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="w-trusted">
          <p>{t.trusted.title}</p>
          <ul>{CLIENTS.slice(0, 6).map((c) => <li key={c}>{c}</li>)}</ul>
          <small>{t.trusted.sub}</small>
        </Reveal>
      </div>
    </section>
  );
}
