import { memo, useMemo } from 'react';

/** Deterministic pseudo-random so SSR/refresh always draws the same city. */
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function buildCity(seed, { minH, maxH, minW, maxW, tallZone }) {
  const rand = rng(seed);
  const out = [];
  let x = -20;
  while (x < 1460) {
    const w = Math.round(minW + rand() * (maxW - minW));
    let h = Math.round(minH + rand() * (maxH - minH));
    if (tallZone && x > tallZone[0] && x < tallZone[1]) h = Math.round(maxH * (0.8 + rand() * 0.45));
    const lit = Array.from({ length: 14 }, () => rand() > 0.55);
    out.push({ x, w, h, lit, spire: h > maxH * 0.9, delay: (rand() * 4).toFixed(2) });
    x += w + 2 + Math.round(rand() * 8);
  }
  return out;
}

/**
 * Cinematic financial skyline (SVG). `variant` picks the layer:
 * far = haze silhouettes, near = lit glass towers. Replace with a photo by swapping this component.
 */
function Skyline({ variant = 'near', className = '', style }) {
  const near = variant === 'near';
  const city = useMemo(
    () => buildCity(near ? 11 : 29, near ? { minH: 120, maxH: 400, minW: 54, maxW: 110, tallZone: [520, 960] } : { minH: 90, maxH: 300, minW: 40, maxW: 80 }),
    [near]
  );
  return (
    <svg className={className} style={style} viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`b-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={near ? '#00D6A0' : '#0b6b58'} />
          <stop offset=".5" stopColor={near ? '#0f3563' : '#0B2547'} />
          <stop offset="1" stopColor="#061A33" />
        </linearGradient>
      </defs>
      {city.map((b, i) => {
        const y = 520 - b.h;
        return (
          <g key={i} opacity={near ? 1 : 0.55}>
            <rect x={b.x} y={y} width={b.w} height={b.h} fill={`url(#b-${variant})`} />
            <rect x={b.x} y={y} width="1.6" height={b.h} fill="#7fd0ff" opacity=".4" />
            {b.spire && <rect x={b.x + b.w / 2 - 1.5} y={y - 38} width="3" height="38" fill="#7fd0ff" opacity=".85" />}
            {near &&
              b.lit.map((on, j) =>
                on ? (
                  <rect key={j} x={b.x + 8 + (j % 4) * Math.max(10, (b.w - 16) / 4)} y={y + 14 + Math.floor(j / 4) * Math.max(26, b.h / 6)} width="5" height="8" fill="#cfeeff" className="window-twinkle" style={{ animationDelay: `${b.delay}s` }} />
                ) : null
              )}
          </g>
        );
      })}
    </svg>
  );
}
export default memo(Skyline);
