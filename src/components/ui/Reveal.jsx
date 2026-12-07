import useInView from '../../hooks/useInView';
import { cn } from '../../utils/cn';

/**
 * The site's ONE motion: a soft fade-up when a block scrolls into view.
 * Same distance, easing and duration everywhere (see `.rise` in styles/warm.css).
 * Extra props (`from`, `delay`) are accepted only for backwards compatibility and ignored.
 */
export default function Reveal({ as: Tag = 'div', from, delay, className, children, ...rest }) {
  const [ref, inView] = useInView();
  return <Tag ref={ref} className={cn('rise', inView && 'is-in', className)} {...rest}>{children}</Tag>;
}
