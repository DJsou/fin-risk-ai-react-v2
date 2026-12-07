/** Latin digits in both languages to match the brand mockups. */
export const formatNumber = (n, decimals = 0) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
