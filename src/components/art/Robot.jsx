import { useId } from 'react';

/**
 * Friendly assistant robot (original SVG, no external assets).
 * variant="head" -> head only, used inside the floating button.
 * variant="full" -> full standing robot with clipboard-free waving arm, used beside the open chat.
 * mood="smile" | "happy" (closed-arc eyes, used when the chat is open).
 */
export default function Robot({ variant = 'full', mood = 'smile', className = '' }) {
  const id = useId().replace(/:/g, '');
  const head = (
    <g className="rb-head">
      <line x1="100" y1="22" x2="100" y2="36" stroke="#9AA6BA" strokeWidth="4" strokeLinecap="round" />
      <circle className="rb-ball" cx="100" cy="17" r="8" fill="#3D86F5" />
      {/* ear cups */}
      <rect x="22" y="62" width="26" height="46" rx="13" fill="#E8EEF8" stroke="#C8D3E6" strokeWidth="2" />
      <rect x="152" y="62" width="26" height="46" rx="13" fill="#E8EEF8" stroke="#C8D3E6" strokeWidth="2" />
      <circle cx="35" cy="85" r="7" fill="none" stroke="#3D86F5" strokeWidth="4" />
      <circle cx="165" cy="85" r="7" fill="none" stroke="#3D86F5" strokeWidth="4" />
      {/* shell */}
      <rect x="38" y="36" width="124" height="98" rx="42" fill={`url(#${id}w)`} stroke="#D3DCEB" strokeWidth="2" />
      {/* face screen */}
      <rect x="50" y="48" width="100" height="74" rx="32" fill="#0B1020" />
      <rect x="50" y="48" width="100" height="74" rx="32" fill="none" stroke="#2E63C9" strokeWidth="2" opacity=".7" />
      <g className="rb-eyes">
        {mood === 'happy' ? (
          <>
            <path d="M68 90 q12 -18 24 0" fill="none" stroke="#6FB1FF" strokeWidth="7" strokeLinecap="round" />
            <path d="M108 90 q12 -18 24 0" fill="none" stroke="#6FB1FF" strokeWidth="7" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="80" cy="84" rx="11" ry="13" fill="#0B1020" stroke="#6FB1FF" strokeWidth="4" />
            <ellipse cx="120" cy="84" rx="11" ry="13" fill="#0B1020" stroke="#6FB1FF" strokeWidth="4" />
            <circle cx="82" cy="82" r="5" fill="#fff" />
            <circle cx="122" cy="82" r="5" fill="#fff" />
          </>
        )}
      </g>
      <path d="M90 105 q10 9 20 0" fill="none" stroke="#6FB1FF" strokeWidth="5" strokeLinecap="round" />
    </g>
  );

  return (
    <svg className={`rb ${className}`} viewBox={variant === 'head' ? '16 0 168 140' : '0 0 200 270'} role="img" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E4EBF7" />
        </linearGradient>
      </defs>
      {variant === 'full' && (
        <g>
          <ellipse cx="100" cy="258" rx="54" ry="8" fill="#3D86F5" opacity=".14" />
          {/* legs */}
          <rect x="72" y="204" width="22" height="40" rx="10" fill="#EEF2FA" stroke="#D3DCEB" strokeWidth="2" />
          <rect x="106" y="204" width="22" height="40" rx="10" fill="#EEF2FA" stroke="#D3DCEB" strokeWidth="2" />
          <ellipse cx="80" cy="248" rx="19" ry="9" fill="#fff" stroke="#3D86F5" strokeWidth="3" />
          <ellipse cx="120" cy="248" rx="19" ry="9" fill="#fff" stroke="#3D86F5" strokeWidth="3" />
          {/* body */}
          <rect x="60" y="136" width="80" height="78" rx="34" fill={`url(#${id}w)`} stroke="#D3DCEB" strokeWidth="2" />
          <path d="M100 142 l-12 10 12 8 12 -8z" fill="#3D86F5" />
          <path d="M100 160 l-11 36 11 11 11 -11z" fill="#3D86F5" />
          {/* resting arm */}
          <rect x="46" y="150" width="18" height="46" rx="9" fill="#EEF2FA" stroke="#D3DCEB" strokeWidth="2" transform="rotate(14 55 150)" />
          <rect x="42" y="174" width="18" height="10" rx="5" fill="#3D86F5" transform="rotate(14 51 180)" />
          {/* waving / pointing arm */}
          <g className="rb-arm">
            <rect x="136" y="146" width="48" height="17" rx="8.5" fill="#EEF2FA" stroke="#D3DCEB" strokeWidth="2" transform="rotate(-24 140 154)" />
            <circle cx="186" cy="130" r="11" fill="#fff" stroke="#D3DCEB" strokeWidth="2" />
            <rect x="152" y="144" width="10" height="14" rx="4" fill="#3D86F5" transform="rotate(-24 157 151)" />
          </g>
        </g>
      )}
      {head}
    </svg>
  );
}
