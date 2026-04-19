import { memo } from 'react';
import { useContent } from '../../shared/hooks/useContent';

function ImpactSection() {
  const { sustainability, language } = useContent();
  const isES = language === 'es';
  const isAR = language === 'ar';

  const tags = isES 
    ? ['Sostenibilidad', 'Fair Trade', 'Comunidades', 'Trazabilidad']
    : isAR
    ? ['الاستدامة', 'التجارة العادلة', 'المجتمعات', 'التتبع']
    : ['Sustainability', 'Fair Trade', 'Communities', 'Traceability'];

  return (
    <section id="impact" className="impact-section">
      <div className="section-inner">
        <div className="impact-grid">
          <div className="impact-visual">
            <div className="impact-img">
              <iframe
                className="impact-video"
                src="https://www.youtube.com/embed/oR7hIGeWDVs?autoplay=1&mute=1&loop=1&playlist=oR7hIGeWDVs&controls=0&showinfo=0&modestbranding=1&rel=0"
                title="Supply chain video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="impact-overlay-card">
              <div className="b2b-num">+</div>
              <div className="b2b-num-label">
                {isES ? 'Comunidades productoras fortalecidas' : isAR ? 'مجتمعات منتجين معززة' : 'Strengthened producer communities'}
              </div>
            </div>
          </div>
          
          <div className="impact-text">
            <span className="section-label">07 — {sustainability.eyebrow}</span>
            <h2 className="section-title">
              {isES ? 'Generando valor real' : isAR ? 'خلق قيمة حقيقية' : 'Generating real value'}<br />
              {isES ? 'en cada etapa de la' : isAR ? 'في كل خطوة من' : 'at every step of the'}<br />
              <em>{isES ? 'cadena de suministro' : isAR ? 'سلسلة التوريد' : 'supply chain'}</em>
            </h2>
            <p>{sustainability.body}</p>
            <p>{isES 
              ? 'Cada operación es una oportunidad para fortalecer los territorios, preservar los ecosistemas y mejorar la calidad de vida de quienes hacen posible los productos de Colombia.'
              : isAR
              ? 'كل عملية هي فرصة لتعزيز المناطق، والحفاظ على النظم البيئية وتحسين جودة حياة الذين يجعلون منتجات كولومبيا ممكنة.'
              : 'Each operation is an opportunity to strengthen territories, preserve ecosystems and improve the quality of life of those who make Colombian products possible.'
            }</p>
            
            <div className="impact-tags">
              {tags.map((tag, i) => (
                <span key={i} className="impact-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(ImpactSection);