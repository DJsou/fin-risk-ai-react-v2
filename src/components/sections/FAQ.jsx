import { useState } from 'react';
import { Plus } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { useT } from '../../i18n';

/** Plain accordion: answers open and close instantly (no animation). */
export default function FAQ() {
  const t = useT().faq;
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="w w-paper w-section">
      <div className="w-wrap w-faq">
        <SectionHeading kicker={t.kicker} title={t.title} />
        <Reveal className="w-acc">
          {t.items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q}>
                <h3>
                  <button id={`faq-b-${i}`} aria-expanded={isOpen} aria-controls={`faq-p-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {it.q}
                    <Plus size={22} aria-hidden="true" />
                  </button>
                </h3>
                <p id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} hidden={!isOpen}>{it.a}</p>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
