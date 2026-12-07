import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Btn from '../ui/Btn';
import useLocalStorage from '../../hooks/useLocalStorage';
import { useT } from '../../i18n';
import { cn } from '../../utils/cn';

/** Three plans. The featured plan is the only dark card on the page. Also used by /pricing. */
export default function Pricing() {
  const t = useT().pricing;
  const navigate = useNavigate();
  const [yearly, setYearly] = useState(false);
  const [, setPlan] = useLocalStorage('frai.plan', null);

  const choose = (id) => { setPlan({ id, yearly, at: Date.now() }); navigate(`/login?plan=${id}`); };
  const price = (p) => (yearly ? Math.round(p * 0.8) : p);

  return (
    <section id="pricing" className="w w-bg w-section">
      <div className="w-wrap" style={{ textAlign: 'center' }}>
        <SectionHeading center kicker={t.kicker} title={t.title} text={t.note} />
        <Reveal>
          <div className="w-toggle" role="group">
            {[[false, t.monthly], [true, t.yearly]].map(([y, label]) => (
              <button key={label} onClick={() => setYearly(y)} aria-pressed={yearly === y}>
                {label}{y && <small>{t.save}</small>}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="w-plans">
          {t.plans.map((p) => {
            const hot = p.id === 'growth';
            return (
              <Reveal key={p.id} as="article" className={cn('w-plan', hot && 'w-plan--hot')}>
                {hot && <span className="w-plan__badge">{t.popular}</span>}
                <h3>{p.name}</h3>
                <p className="w-plan__desc">{p.desc}</p>
                <div className="w-plan__price"><span>${price(p.price)}</span><small>{t.per}</small></div>
                <ul>
                  {p.feats.map((f) => <li key={f}><Check size={18} aria-hidden="true" />{f}</li>)}
                </ul>
                <Btn variant={hot ? 'gold' : 'line'} block onClick={() => choose(p.id)}>{t.choose}</Btn>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
