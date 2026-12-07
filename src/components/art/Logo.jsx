/** Fin Risk AI mark. `markColor` recolors the shield; `subClass` styles the tagline (defaults suit the dark app). */
export default function Logo({ className = 'h-10', showText = true, subtitle = true, markColor = '#20E6CF', subClass = 'text-white/70' }) {
  return (
    <span className="inline-flex items-center gap-3" dir="ltr">
      <svg viewBox="0 0 48 52" fill="none" aria-hidden="true" className={className}>
        <path d="M24 3 5 10v14c0 11 8 18 19 22 11-4 19-11 19-22V10z" stroke={markColor} strokeWidth="3" strokeLinejoin="round" />
        <path d="M15 33v-8M24 33V18M33 33V12" stroke={markColor} strokeWidth="4.5" strokeLinecap="round" />
      </svg>
      {showText && (
        <span className="leading-tight">
          <b className="block text-xl font-extrabold tracking-tight">Fin Risk AI</b>
          {subtitle && <small className={`block text-[10px] font-medium ${subClass}`}>Smarter Risk. Stronger Future</small>}
        </span>
      )}
    </span>
  );
}
