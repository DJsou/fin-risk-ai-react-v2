/** Fin Risk AI lockup for the public site. Inherits text colour; the shield uses gold. */
export default function Brand({ mark = '#C79A3F', tagline = true }) {
  return (
    <span className="w-brand" dir="ltr">
      <svg viewBox="0 0 48 52" fill="none" aria-hidden="true">
        <path d="M24 3 5 10v14c0 11 8 18 19 22 11-4 19-11 19-22V10z" stroke={mark} strokeWidth="3" strokeLinejoin="round" />
        <path d="M15 33v-8M24 33V18M33 33V12" stroke={mark} strokeWidth="4.5" strokeLinecap="round" />
      </svg>
      <span>
        <b>Fin Risk AI</b>
        {tagline && <small>Smarter Risk. Stronger Future</small>}
      </span>
    </span>
  );
}
