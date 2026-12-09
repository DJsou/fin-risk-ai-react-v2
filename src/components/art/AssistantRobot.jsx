import { useId } from 'react';

/**
 * Fin Risk AI assistant robot (vector, so it stays sharp at any size and every part can move):
 * white shell, dark visor with glowing smiling eyes, green headphones, shield-and-check on the chest, a waving arm,
 * and a glowing platform. All motion is CSS (see styles/assistant.css) and stops under prefers-reduced-motion.
 * The right arm waves while the chat is closed and points at the chat while it is open.
 */
export function Robot({ className = '' }) {
  const u = useId().replace(/:/g, '');
  const id = (n) => `${n}-${u}`;
  const ref = (n) => `url(#${id(n)})`;
  return (
    <svg className={`ai-robot ${className}`} viewBox="0 0 120 168" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id('shell')} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".55" stopColor="#e7f1ec" /><stop offset="1" stopColor="#b9d2c7" /></linearGradient>
        <linearGradient id={id('visor')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12382d" /><stop offset="1" stopColor="#04180f" /></linearGradient>
        <linearGradient id={id('green')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5df5b4" /><stop offset="1" stopColor="#14a56f" /></linearGradient>
        <radialGradient id={id('plat')} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#7dffc9" stopOpacity=".85" /><stop offset=".6" stopColor="#2fd196" stopOpacity=".35" /><stop offset="1" stopColor="#2fd196" stopOpacity="0" /></radialGradient>
        <filter id={id('glow')} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>

      {/* glowing platform */}
      <g className="ai-plat">
        <ellipse cx="60" cy="152" rx="56" ry="13" fill={ref('plat')} />
        <ellipse className="ai-ring ai-ring--2" cx="60" cy="150" rx="40" ry="8" fill="none" stroke="#6dffc2" strokeWidth="1.6" />
        <ellipse className="ai-ring" cx="60" cy="150" rx="40" ry="8" fill="none" stroke="#6dffc2" strokeWidth="2" />
        <ellipse cx="60" cy="148" rx="31" ry="6" fill="#0b3a2c" stroke="#3fe3a3" strokeWidth="1.2" />
      </g>

      <g className="ai-float">
        {/* legs */}
        <rect x="42" y="124" width="14" height="22" rx="7" fill={ref('shell')} />
        <rect x="64" y="124" width="14" height="22" rx="7" fill={ref('shell')} />
        <rect x="42" y="136" width="14" height="4" rx="2" fill={ref('green')} />
        <rect x="64" y="136" width="14" height="4" rx="2" fill={ref('green')} />

        {/* hanging arm */}
        <g transform="rotate(8 31 98)"><rect x="25" y="94" width="12" height="32" rx="6" fill={ref('shell')} /><rect x="25" y="108" width="12" height="4" rx="2" fill={ref('green')} /></g>

        {/* body */}
        <rect x="32" y="84" width="56" height="48" rx="22" fill={ref('shell')} />
        <ellipse cx="46" cy="94" rx="10" ry="5" fill="#fff" opacity=".7" />
        <path d="M60 96 74 101v9c0 8-6 13-14 16-8-3-14-8-14-16v-9z" fill={ref('green')} filter={ref('glow')} />
        <path d="m53 110 5 5 9-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* waving / pointing arm */}
        <g className="ai-arm">
          <rect x="82" y="94" width="12" height="32" rx="6" fill={ref('shell')} />
          <rect x="82" y="108" width="12" height="4" rx="2" fill={ref('green')} />
          <circle cx="88" cy="128" r="7.5" fill={ref('shell')} />
        </g>

        {/* head */}
        <g className="ai-head">
          <line x1="60" y1="22" x2="60" y2="12" stroke="#b9d2c7" strokeWidth="2.4" strokeLinecap="round" />
          <circle className="ai-ant" cx="60" cy="10" r="4" fill={ref('green')} filter={ref('glow')} />
          <circle cx="19" cy="53" r="10" fill="#0f5a43" /><circle cx="19" cy="53" r="6" fill={ref('green')} className="ai-ear" filter={ref('glow')} />
          <circle cx="101" cy="53" r="10" fill="#0f5a43" /><circle cx="101" cy="53" r="6" fill={ref('green')} className="ai-ear" filter={ref('glow')} />
          <rect x="22" y="22" width="76" height="62" rx="28" fill={ref('shell')} />
          <ellipse cx="46" cy="30" rx="16" ry="5" fill="#fff" opacity=".75" />
          <rect x="29" y="31" width="62" height="42" rx="20" fill={ref('visor')} />
          <path d="M36 38c10-5 38-5 48 0" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="3" strokeLinecap="round" />
          <g className="ai-eyes" filter={ref('glow')}>
            <path d="M42 56c3.5-9 11-9 14.5 0" fill="none" stroke="#5df5b4" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M63.5 56c3.5-9 11-9 14.5 0" fill="none" stroke="#5df5b4" strokeWidth="4.2" strokeLinecap="round" />
          </g>
          <path className="ai-mouth" d="M54 63c3.5 3.5 8.5 3.5 12 0" fill="none" stroke="#5df5b4" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="40" cy="64" r="3" fill="#5df5b4" opacity=".28" /><circle cx="80" cy="64" r="3" fill="#5df5b4" opacity=".28" />
        </g>
      </g>
    </svg>
  );
}

/** Round avatar for the chat header. */
export function RobotFace({ className = '' }) {
  return (
    <svg className={`ai-face ${className}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="24" fill="#fff" />
      <rect x="8" y="12" width="32" height="23" rx="11" fill="#082f24" />
      <path d="M15.5 24c1.8-4.6 5.6-4.6 7.4 0M25.1 24c1.8-4.6 5.6-4.6 7.4 0" fill="none" stroke="#5df5b4" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M21 29c1.6 1.6 4.4 1.6 6 0" fill="none" stroke="#5df5b4" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
