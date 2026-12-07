import { cn } from '../../utils/cn';

/** Clean gold button. variant: gold (default) | line (ink outline on light) | glass (white outline on photos). */
export default function Btn({ as: Tag = 'button', variant = 'gold', size = 'md', block = false, className, children, ...rest }) {
  return (
    <Tag className={cn('w-btn', `w-btn--${variant}`, size === 'sm' && 'w-btn--sm', block && 'w-btn--block', className)} {...rest}>
      {children}
    </Tag>
  );
}
