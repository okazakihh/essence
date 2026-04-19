import { memo } from 'react';
import { useContent } from '../../shared/hooks/useContent';
import { ArrowRight, ShoppingBag } from 'lucide-react';

function HeroSection() {
  const { hero, language } = useContent();
  const isES = language === 'es';
  const isAR = language === 'ar';
  const originLabel = isES ? 'Origen Colombiano' : isAR ? 'منشأ كولومبي' : 'Colombian Origin';

  return (
    <section className="hero-section">
      <div className="hero-diagonal"></div>
      <div className="hero-left">
        <span className="hero-eyebrow">🌍 {hero.eyebrow}</span>
        <h1 className="hero-title">
          {hero.headline.before}<br />
          <em>{hero.headline.highlight}</em><br />
          {hero.headline.after}
        </h1>
        <p className="hero-subtitle">{hero.description}</p>
        <div className="hero-ctas">
          <a href={hero.cta.primary.href} className="btn-primary flex items-center gap-2">
            <ArrowRight size={18} />
            {hero.cta.primary.label}
          </a>
          <a href={hero.cta.secondary.href} target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2">
            <ShoppingBag size={18} />
            {hero.cta.secondary.label}
          </a>
        </div>
        {hero.microLine && (
          <p className="hero-trust">{hero.microLine}</p>
        )}
      </div>
      <div className="hero-right">
        <iframe
          className="hero-video"
          src="https://www.youtube.com/embed/8OKRI0uvH1U?autoplay=1&mute=1&loop=1&playlist=8OKRI0uvH1U&controls=0&showinfo=0&modestbranding=1&rel=0"
          title="Hero Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <div className="hero-overlay"></div>
        <div className="hero-badge">
          <div className="hero-badge-num">100%</div>
          <div className="hero-badge-label">{originLabel}</div>
        </div>
      </div>
    </section>
  );
}

export default memo(HeroSection);