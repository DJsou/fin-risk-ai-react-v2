import { asset } from '../../utils/asset';
import { useId } from 'react';

/**
 * Animated brand panel of the sign-in screens (real DOM / SVG / CSS animation, no video).
 * Same story as the reference clip: the gold mark builds itself bar by bar, the city fades up out of the dark, the name blurs in,
 * the shield is drawn and lights up, the slogan is typed, light orbits sweep around the shield and the growth chart builds inside it,
 * then everything settles into a calm glowing loop. All timings live in auth.css (.au-a-*).
 * Layers share one 1024 x 1024 stage that is scaled like `object-fit: cover`, so the SVG parts line up with the pictures on every screen.
 */
const AR = /[\u0600-\u06FF]/;

function Typed({ text, start = 0, span = 1.1 }) {
  // Arabic letters join, so they are revealed word by word; other scripts letter by letter
  const units = AR.test(text) ? text.split(/(\s+)/) : Array.from(text);
  const real = units.filter((u) => u.trim() !== '' || !AR.test(text)).length || 1;
  let i = 0;
  return (
    <>
      <span className="au-sr">{text}</span>
      <span aria-hidden="true">
        {units.map((u, k) => {
          if (u.trim() === '' && AR.test(text)) return u;
          const d = start + (i++ / real) * span;
          return <span key={k} className="au-a-ch" style={{ animationDelay: `${d.toFixed(3)}s` }}>{u === ' ' ? '\u00A0' : u}</span>;
        })}
      </span>
    </>
  );
}

/** the gold mark (4 bars, base plate, growth arrow) drawn as SVG so every part can animate */
export function AnimatedMark({ className = '' }) {
  const id = useId().replace(/:/g, '');
  const grad = `mk-${id}`;
  return (
    <svg className={`au-mark ${className}`} viewBox="0 0 375 349" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F8EAB0" /><stop offset=".55" stopColor="#E3C677" /><stop offset="1" stopColor="#B98F3E" /></linearGradient>
      </defs>
      <g className="au-mark__glow" fill={`url(#${grad})`}>
        <polygon className="au-a-plate" points="18,322 357,322 371,346 4,346" />
        <rect className="au-a-bar au-a-bar--1" x="35" y="228" width="55" height="84" rx="3" />
        <rect className="au-a-bar au-a-bar--2" x="117" y="185" width="55" height="127" rx="3" />
        <rect className="au-a-bar au-a-bar--3" x="198" y="154" width="55" height="158" rx="3" />
        <rect className="au-a-bar au-a-bar--4" x="280" y="110" width="54" height="202" rx="3" />
        <polyline className="au-a-line" pathLength="1" points="48,186 155,98 222,128 312,44" stroke={`url(#${grad})`} strokeWidth="22" strokeLinejoin="miter" strokeLinecap="butt" fill="none" />
        <polygon className="au-a-head" points="274,22 340,6 326,78" />
      </g>
    </svg>
  );
}

export default function AuthScene() {
  return (
    <div className="au__scene" aria-hidden="true">
      <div className="au-st">
        <img className="au-st__img au-a-plate-img" src={asset('/images/brand/auth-plate-wide.webp')} alt="" width="1792" height="1024" decoding="async" />
        <img className="au-st__img au-a-orbit" src={asset('/images/brand/auth-orbit.webp')} alt="" width="1024" height="1024" decoding="async" />
        <img className="au-st__img au-a-shield" src={asset('/images/brand/auth-shield.webp')} alt="" width="1024" height="1024" decoding="async" />
        <svg className="au-st__img au-a-over" viewBox="0 0 1024 1024" fill="none">
          <defs>
            <linearGradient id="au-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBF1C2" /><stop offset="1" stopColor="#EBD48C" /></linearGradient>
          </defs>
          {/* gold edge drawn around the shield */}
          <path className="au-a-edge" pathLength="1" d="M512 252 693 318 694 470C694 590 604 658 512 702 420 658 330 590 330 470L330 318Z" stroke="#FFF0A8" strokeWidth="5" strokeLinejoin="round" />
          {/* growth chart that builds inside the shield */}
          <g className="au-a-chart" fill="url(#au-gold)" stroke="#FFF6CF" strokeWidth="1.6">
            <rect className="au-a-cbar au-a-cbar--1" x="433" y="493" width="30" height="49" />
            <rect className="au-a-cbar au-a-cbar--2" x="476" y="465" width="30" height="77" />
            <rect className="au-a-cbar au-a-cbar--3" x="519" y="450" width="30" height="92" />
            <rect className="au-a-cbar au-a-cbar--4" x="562" y="419" width="31" height="123" />
            <polyline className="au-a-cline" pathLength="1" points="432,471 484,427 513,439 574,384" stroke="url(#au-gold)" strokeWidth="10" strokeLinejoin="miter" fill="none" />
            <polygon className="au-a-chead" points="554,373 592,363 590,402" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export { Typed };
