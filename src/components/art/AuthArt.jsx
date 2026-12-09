import { asset } from '../../utils/asset';
import { useId } from 'react';
import { MarkShapes } from './Mark';

/**
 * Artwork for the green side of the sign-in screens: the green towers from the reference photo, soft gold light trails and a gold shield
 * holding the Fin Risk AI mark. Decorative only.
 */
export default function AuthArt({ className = '' }) {
  const id = useId().replace(/:/g, '');
  const g = (n) => `${n}-${id}`;
  return (
    <svg viewBox="0 0 520 420" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={g('gold')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7DE92" /><stop offset="1" stopColor="#B8861B" /></linearGradient>
        <linearGradient id={g('fade')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B4A36" stopOpacity="0" /><stop offset="1" stopColor="#052A1E" stopOpacity=".9" /></linearGradient>
        <linearGradient id={g('top')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0C4F39" /><stop offset="1" stopColor="#0C4F39" stopOpacity="0" /></linearGradient>
        <radialGradient id={g('glow')} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#F3D27A" stopOpacity=".38" /><stop offset="1" stopColor="#F3D27A" stopOpacity="0" /></radialGradient>
      </defs>

      {/* skyline: the green towers from the reference photo */}
      <image href={asset('/images/brand/auth-skyline.jpg')} x="-20" y="150" width="560" height="290" preserveAspectRatio="xMidYMid slice" opacity=".5" />
      <rect x="0" y="150" width="520" height="290" fill="#052A1E" fillOpacity=".35" />
      <rect x="0" y="140" width="520" height="150" fill={`url(#${g('top')})`} />
      <rect x="0" y="230" width="520" height="190" fill={`url(#${g('fade')})`} />

      {/* light trails */}
      <ellipse cx="260" cy="262" rx="240" ry="110" fill={`url(#${g('glow')})`} />
      <path d="M-10 372C90 316 170 340 260 330s200-48 270-6" stroke="#F3D27A" strokeOpacity=".55" strokeWidth="1.6" />
      <path d="M-10 392C110 336 190 372 280 352s190-40 250-10" stroke="#F3D27A" strokeOpacity=".3" strokeWidth="1.2" />
      <path d="M-10 352C80 316 190 318 280 306s170-30 250-4" stroke="#7ED4AE" strokeOpacity=".35" strokeWidth="1.2" />

      {/* shield */}
      <path d="M260 138 168 170v78c0 62 40 104 92 126 52-22 92-64 92-126v-78z" fill="#0A3F2E" fillOpacity=".78" stroke={`url(#${g('gold')})`} strokeWidth="5" strokeLinejoin="round" />
      <path d="M260 154 182 181v66c0 52 33 88 78 108 45-20 78-56 78-108v-66z" stroke="#F3D27A" strokeOpacity=".4" strokeWidth="1.5" />
      <g transform="translate(206 192) scale(2.25)"><MarkShapes color="#F3D27A" /></g>
    </svg>
  );
}
