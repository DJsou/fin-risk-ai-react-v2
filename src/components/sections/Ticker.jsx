/** Demo brands (fictional), same names as the "trusted by" line below. */
const BRANDS = ['Future Bank', 'Vision Corp', 'Prime Financial', 'Global Finance', 'Capital Trust'];
// each row holds the list twice, so even a very wide screen never shows an empty gap while the loop restarts
const LOOP = [...BRANDS, ...BRANDS];

/**
 * One line of moving text under the hero: the partner brand names, scrolling slowly and endlessly.
 * The list is rendered twice so the loop has no seam; the copy is hidden from screen readers. Stops on hover / touch,
 * and is a static wrapped line for people who prefer reduced motion.
 */
export default function Ticker() {
  const row = (hidden) => (
    <ul className="w-ticker__row" aria-hidden={hidden || undefined}>
      {LOOP.map((x, i) => <li key={`${x}-${i}`}>{x}</li>)}
    </ul>
  );
  return (
    <section className="w w-ticker" aria-label={BRANDS.join(', ')}>
      <div className="w-ticker__track">{row(false)}{row(true)}</div>
    </section>
  );
}
