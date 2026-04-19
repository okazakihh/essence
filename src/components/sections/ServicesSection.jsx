import { useContent } from '../../shared/hooks/useContent';
import { MapPin, Truck, Award, Eye, Leaf, Handshake } from 'lucide-react';

const ICONS = {
  MapPin,
  Truck,
  Award,
  Eye,
  Leaf,
  Handshake,
};

const ACCENT_COLORS = {
  green:  'text-brand-cyan',
  magenta: 'text-brand-purple',
  gold:   'text-brand-gold',
  orange: 'text-brand-orange',
};

export default function ServicesSection() {
  const { services } = useContent();

  return (
    <section id="services" className="py-20 px-[10%]">
      <p className="text-xs tracking-[0.35em] uppercase text-brand-purple mb-2">{services.eyebrow}</p>
      <h2 className="section-title">{services.title}</h2>
      <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mb-12">
        {services.description}
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.items.map((item, i) => {
          const Icon = ICONS[item.icon];
          return (
            <div key={i} className="offer-card">
              {Icon && <Icon size={32} className={ACCENT_COLORS[item.accent]} />}
              <h3 className="text-lg font-semibold mb-2 text-brand-purple">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
            </div>
          );
        })}
      </div>
      
      <div className="text-center mt-12">
        <a href={services.cta.primary.href} className="btn-primary">
          {services.cta.primary.label}
        </a>
      </div>
    </section>
  );
}