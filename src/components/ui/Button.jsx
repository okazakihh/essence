import { cn } from '../../shared/utils/cn';

const VARIANTS = {
  primary:   'bg-brand-green hover:bg-green-800 text-white border-transparent',
  secondary: 'bg-transparent hover:bg-white/10 text-brand-light border-brand-light/30 hover:border-brand-light',
  magenta:   'bg-brand-magenta hover:bg-pink-800 text-white border-transparent',
  outline:   'bg-transparent border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black',
  ghost:     'bg-transparent border-transparent text-brand-light/60 hover:text-brand-light',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-3 text-xs',
  lg: 'px-7 py-4 text-xs',
};

export default function Button({ variant = 'primary', size = 'md', className, children, ...rest }) {
  return (
    <button
      className={cn(
        'rounded-sm border font-body font-medium tracking-widest uppercase transition-all duration-200',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}