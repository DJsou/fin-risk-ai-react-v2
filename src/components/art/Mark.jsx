/** The shapes of the mark on a 48x48 grid, reusable inside other SVGs. */
export function MarkShapes({ color = '#D4A537' }) {
  return (
    <>
      <rect x="6" y="31" width="6.5" height="11" rx="1.6" fill={color} />
      <rect x="15.5" y="25" width="6.5" height="17" rx="1.6" fill={color} />
      <rect x="25" y="19" width="6.5" height="23" rx="1.6" fill={color} />
      <rect x="34.5" y="13" width="6.5" height="29" rx="1.6" fill={color} />
      <path d="M5 21.5 17 13l8 4.5L40 5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32.5 4.5H41v8.5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/** Fin Risk AI mark: four rising bars with a growth arrow. Colour comes from the `color` prop (gold by default). */
export default function Mark({ color = '#D4A537', className, title }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} aria-label={title}>
      <MarkShapes color={color} />
    </svg>
  );
}
