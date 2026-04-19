import { memo } from 'react';
import { useContent } from '../../shared/hooks/useContent';

function CtaSection() {
  const { contact, language } = useContent();
  const isES = language === 'es';
  const isAR = language === 'ar';

  return (
    <section id="contact" className="cta-final">
      <div className="section-inner">
        <span className="cta-label">{isES ? '¿Listo para asociarte?' : isAR ? 'مستعد للشراكة؟' : 'Ready to partner?'}</span>
        <h2 className="cta-title">
          {isES ? 'Construyamos tu suministro' : isAR ? 'لنبني سلسلة توريدك' : "Let's build your supply"}<br />
          <em>{isES ? 'desde el origen' : isAR ? 'من المنشأ' : 'from origin'}</em>
        </h2>
        <p className="cta-sub">
          {isES 
            ? 'Conectemos tu negocio con productos colombianos confiables y trazables. Construyamos juntos una relación de largo plazo.'
            : isAR
            ? 'دعنا نربط أعمالك بالمنتجات الكولومبية الموثوقة والقابلة للتتبع. لنبني علاقة طويلة الأمد معاً.'
            : "Let's connect your business with reliable and traceable Colombian products. Let's build a long-term relationship together."
          }
        </p>
        <div className="cta-btns">
          <a href={`mailto:${contact.direct.email}`} className="btn-gold">
            {isES ? 'Contáctanos →' : isAR ? 'تواصل معنا →' : 'Contact Us →'}
          </a>
          <a href="#b2b" className="btn-outline-cream">
            {isES ? 'Iniciar una asociación' : isAR ? 'ابدأ شراكة' : 'Start a Partnership'}
          </a>
        </div>
      </div>
    </section>
  );
}

export default memo(CtaSection);