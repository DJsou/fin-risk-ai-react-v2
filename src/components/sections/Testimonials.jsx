import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { useT } from '../../i18n';

/** Three quotes side by side. Static: nothing rotates. Initials stand in for portraits (no stock faces). */
export default function Testimonials() {
  const t = useT().testi;
  return (
    <section id="testimonials" className="w w-sand w-section">
      <div className="w-wrap">
        <SectionHeading center kicker={t.kicker} title={t.title} />
        <div className="w-quotes">
          {t.items.map((it) => (
            <Reveal key={it.n} as="figure" className="w-quote">
              <blockquote>{it.q}</blockquote>
              <figcaption>
                <i aria-hidden="true">{it.n.split(' ').map((w) => w[0]).slice(0, 2).join('')}</i>
                <span><b>{it.n}</b><span>{it.r}</span></span>
              </figcaption>
            </Reveal>
          ))}
        </div>
        <p className="w-fine">{t.note}</p>
      </div>
    </section>
  );
}
