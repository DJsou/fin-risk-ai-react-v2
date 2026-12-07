import { prefersReducedMotion } from './format';

/** Smooth-scroll to a section id, offset for the fixed navbar. */
export function scrollToId(id, offset = 76) {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - (id === 'top' ? 0 : offset);
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  return true;
}
