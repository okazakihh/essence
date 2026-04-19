import { cn } from '../../shared/utils/cn';

const COLORS = {
  magenta: 'bg-brand-magenta',
  gold:    'bg-brand-gold',
  green:   'bg-brand-green',
  orange:  'bg-brand-orange',
};

export default function AccentLine({ color = 'magenta', className }) {
  return <div className={cn('w-9 h-0.5 mb-5', COLORS[color], className)} />;
}