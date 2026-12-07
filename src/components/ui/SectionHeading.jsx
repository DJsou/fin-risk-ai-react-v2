import Reveal from './Reveal';
import { cn } from '../../utils/cn';

/** Kicker + headline + optional lead paragraph. */
export default function SectionHeading({ kicker, title, text, center = false, className }) {
  return (
    <Reveal className={cn('w-head', center && 'w-head--center', className)}>
      {kicker && <span className="w-kicker">{kicker}</span>}
      <h2 className="w-h2">{title}</h2>
      {text && <p className="w-lead">{text}</p>}
    </Reveal>
  );
}
