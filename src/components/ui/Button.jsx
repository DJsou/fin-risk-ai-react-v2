import { cn } from '../../utils/cn';

const variants = {
  accent: 'bg-accent-grad text-[#03231f] shadow-accent hover:shadow-[0_14px_36px_-8px_rgba(0,214,160,.75)] hover:-translate-y-0.5',
  ghost: 'border border-white/50 bg-white/5 text-white hover:bg-white/15 backdrop-blur',
  dark: 'bg-brand-800 text-white hover:bg-brand-700 hover:-translate-y-0.5',
  outline: 'border border-brand-800 text-brand-800 hover:bg-brand-800 hover:text-white',
};
const sizes = { md: 'px-6 py-3 text-sm', sm: 'px-4 py-2 text-[13px]', lg: 'px-8 py-4 text-base' };

export default function Button({ as: Tag = 'button', variant = 'accent', size = 'md', className, children, ...rest }) {
  return (
    <Tag className={cn('inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition duration-300 active:scale-[.97]', variants[variant], sizes[size], className)} {...rest}>
      {children}
    </Tag>
  );
}
