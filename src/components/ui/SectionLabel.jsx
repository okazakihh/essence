import { cn } from '../../shared/utils/cn';

const COLORS = {
  magenta: 'text-brand-magenta',
  gold:    'text-brand-gold',
  green:   'text-brand-green',
  orange:  'text-brand-orange',
};

export default function SectionLabel({ children, color = 'magenta', className }) {
  return (
    <p className={cn('text-[10px] tracking-[0.35em] uppercase font-body mb-3', COLORS[color], className)}>
      {children}
    </p>
  );
}