import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useInView from '../../hooks/useInView';
import { useLang } from '../../i18n';
import { cn } from '../../utils/cn';

/** Demo brands (fictional), shown left to right exactly as in the design. */
const BRANDS = ['Future Bank', 'Vision Corp', 'Prime Financial', 'Global Finance', 'Capital Trust'];
const STEP_MS = 3400;

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * The block under the hero (matches the approved reference):
 *  1. candlestick pager — prev / next arrows and five candles; the active candle grows, and it moves on by itself every few
 *     seconds (pauses on hover / focus, stops for reduced motion). Each step lights the matching risk pill below.
 *  2. risk pills, then the "trusted by" line, the demo brand names and the demo notice.
 */
export default function Trusted() {
  const { dict: t, isRtl } = useLang();
  const tr = t.trusted;
  const [ref, inView] = useInView({ threshold: 0.25, once: false });
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(2);
  const [paused, setPaused] = useState(false);
  const n = tr.chips.length;

  useEffect(() => { if (inView) setSeen(true); }, [inView]);
  useEffect(() => {
    if (!inView || paused || reduced()) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % n), STEP_MS);
    return () => clearTimeout(id);
  }, [inView, paused, active, n]);

  const go = (i) => setActive((i + n) % n);
  const chipOn = isRtl ? n - 1 - active : active; // candles run left to right; the first pill is the right-most one in Arabic

  return (
    <section id="trusted" ref={ref} className={cn('w w-bg w-section tr', seen && 'is-seen')}>
      <div className="w-wrap">
        <div className="tr__pager" dir="ltr" role="group" aria-label={tr.title}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <button type="button" className="tr__arrow" onClick={() => go(active - 1)} aria-label={tr.prev}><ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" /></button>
          <div className="tr__candles">
            {tr.chips.map((_, k) => (
              <button key={k} type="button" className={cn('tr__candle', k === active && 'is-on')} onClick={() => go(k)} aria-label={`${tr.go} ${k + 1}`} aria-current={k === active ? 'true' : undefined}>
                <i className="tr__wick" /><i className="tr__body" />
              </button>
            ))}
          </div>
          <button type="button" className="tr__arrow" onClick={() => go(active + 1)} aria-label={tr.next}><ChevronRight size={20} strokeWidth={1.8} aria-hidden="true" /></button>
        </div>


        <ul className="tr__chips">
          {tr.chips.map((c, i) => <li key={c} className={cn(i === chipOn && 'is-on')} style={{ '--i': i }}><span aria-hidden="true" />{c}</li>)}
        </ul>

        <div className="tr__trust">
          <p>{tr.title}</p>
          <ul dir="ltr">{BRANDS.map((b) => <li key={b}>{b}</li>)}</ul>
          <small>{tr.sub}</small>
        </div>
      </div>
    </section>
  );
}
