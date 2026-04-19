import { cn } from '../../shared/utils/cn';

const TAG_STYLES = {
  green:  'bg-brand-green/20 text-emerald-400 border border-brand-green/40',
  orange: 'bg-brand-orange/15 text-orange-400 border border-brand-orange/35',
  gold:   'bg-brand-gold/15 text-yellow-400 border border-brand-gold/35',
};

export default function ProductCard({ icon, name, sub, tag, color = 'green', wide = false }) {
  return (
    <div className={cn(
      'bg-white/[0.04] border border-brand-gold/20 rounded p-5 relative overflow-hidden',
      wide && 'col-span-2 py-4',
    )}>
      {wide ? (
        <div className="flex items-center gap-4">
          <span className="text-2xl">{icon}</span>
          <div>
            <h3 className="font-display text-base font-medium">{name}</h3>
            <p className="text-[11px] text-brand-light/50">{sub}</p>
          </div>
          <span className={cn('text-[9px] tracking-widest uppercase px-2 py-1 rounded-sm ml-auto', TAG_STYLES[color])}>
            {tag}
          </span>
        </div>
      ) : (
        <>
          <span className="text-3xl mb-2.5 block">{icon}</span>
          <h3 className="font-display text-lg font-medium mb-1">{name}</h3>
          <p className="text-[11px] text-brand-light/50">{sub}</p>
          <span className={cn('absolute top-3 right-3 text-[9px] tracking-widest uppercase px-2 py-1 rounded-sm', TAG_STYLES[color])}>
            {tag}
          </span>
        </>
      )}
    </div>
  );
}