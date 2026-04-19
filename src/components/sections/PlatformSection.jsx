import { useContent } from '../../shared/hooks/useContent';
import { Building2, ShoppingBag } from 'lucide-react';

export default function PlatformSection() {
  const { platform } = useContent();
  const { title, description, corporate, store } = platform;

  return (
    <section id="platforms" className="py-20 px-[10%]">
      <h2 className="section-title">{title}</h2>
      <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mb-12">
        {description}
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-brand-cyan/10 border border-brand-cyan/30 rounded-xl p-8">
          <span className="inline-block text-xs tracking-[0.25em] uppercase px-3 py-1.5 rounded-sm mb-5 bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40">
            {corporate.badge}
          </span>
          <div className="flex items-center gap-3 mb-3">
            <Building2 size={24} className="text-brand-purple" />
            <h3 className="text-xl font-semibold text-brand-purple">{corporate.title}</h3>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mb-5">{corporate.body}</p>
          <ul className="space-y-2 mb-7">
            {corporate.features.map((f, i) => (
              <li key={i} className="text-sm text-gray-500 pl-3 border-l-2 border-brand-gold">{f}</li>
            ))}
          </ul>
          <a href={corporate.cta.href} className="btn-primary">
            {corporate.cta.label}
          </a>
        </div>
        
        <div className="bg-brand-purple/10 border border-brand-purple/30 rounded-xl p-8">
          <span className="inline-block text-xs tracking-[0.25em] uppercase px-3 py-1.5 rounded-sm mb-5 bg-brand-purple/20 text-brand-purple border border-brand-purple/40">
            {store.badge}
          </span>
          <div className="flex items-center gap-3 mb-3">
            <ShoppingBag size={24} className="text-brand-purple" />
            <h3 className="text-xl font-semibold text-brand-purple">{store.title}</h3>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mb-5">{store.body}</p>
          <ul className="space-y-2 mb-7">
            {store.features.map((f, i) => (
              <li key={i} className="text-sm text-gray-500 pl-3 border-l-2 border-brand-gold">{f}</li>
            ))}
          </ul>
          <a href={store.cta.href} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
            {store.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}