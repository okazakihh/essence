import { useState, memo } from 'react';
import { useContent } from '../../shared/hooks/useContent';
import QuoteModal from '../ui/QuoteModal';

function B2BSection() {
  const { b2b, language } = useContent();
  const [modalOpen, setModalOpen] = useState(false);
  const isES = language === 'es';
  const isAR = language === 'ar';

  const bullets = [
    { icon: '📦', key: 'sourcing' },
    { icon: '🔬', key: 'development' },
    { icon: '🚢', key: 'logistics' },
    { icon: '📋', key: 'compliance' },
  ];

  const getLocalizedText = (key) => {
    const texts = {
      sourcing:    isES ? 'Abastecimiento directo'                          : isAR ? 'المصادر المباشرة'                              : 'Direct sourcing',
      development: isES ? 'Desarrollo de producto'                          : isAR ? 'تطوير المنتج'                                  : 'Product development',
      logistics:   isES ? 'Exportación y logística con aliados estratégicos': isAR ? 'التصدير والخدمات اللوجستية مع شركاء استراتيجيين': 'Export & logistics with strategic partners',
      compliance:  isES ? 'Cumplimiento normativo'                          : isAR ? 'الامتثال التنظيمي'                             : 'Regulatory compliance',
    };
    return texts[key];
  };

  const tracLabel  = isES ? 'Trazabilidad garantizada'  : isAR ? 'تتبع مضمون'              : 'Guaranteed traceability';
  const srcNum     = isES ? 'Directo'                    : isAR ? 'مباشر'                   : 'Direct';
  const srcLabel   = isES ? 'Sourcing desde origen'      : isAR ? 'المصادر من المنشأ'       : 'Sourcing from origin';
  const compNum    = isES ? 'Global'                     : isAR ? 'عالمي'                   : 'Global';
  const compLabel  = isES ? 'Cumplimiento internacional' : isAR ? 'الامتثال الدولي'          : 'International compliance';

  return (
    <section id="b2b" className="b2b-section">
      <div className="section-inner">
        <div className="b2b-grid">
          <div className="b2b-text">
            <span className="section-label" style={{ color: 'rgba(245,240,232,0.55)' }}>
              06 — {b2b.eyebrow}
            </span>
            <h2 className="section-title">
              {b2b.title.split(' ').slice(0, -1).join(' ')}<br />
              <em>{b2b.title.split(' ').slice(-1)}</em>
            </h2>
            <p>{b2b.description}</p>
            
            <div className="b2b-bullets">
              {bullets.map((bullet, i) => (
                <div key={i} className="b2b-bullet">
                  <span className="b2b-bullet-icon">{bullet.icon}</span>
                  <span className="b2b-bullet-text">
                    {getLocalizedText(bullet.key)}
                  </span>
                </div>
              ))}
            </div>
            
            <br />
            <button onClick={() => setModalOpen(true)} className="btn-gold" style={{ marginTop: '16px', cursor: 'pointer' }}>
              {b2b.cta.primary.label} →
            </button>
          </div>
          
          <div className="b2b-visual">
            <div className="b2b-visual-card">
              <div className="b2b-num">100%</div>
              <div className="b2b-num-label">{tracLabel}</div>
            </div>
            <div className="b2b-visual-card">
              <div className="b2b-num">{srcNum}</div>
              <div className="b2b-num-label">{srcLabel}</div>
            </div>
            <div className="b2b-visual-card">
              <div className="b2b-num">{compNum}</div>
              <div className="b2b-num-label">{compLabel}</div>
            </div>
          </div>
        </div>
      </div>
      <QuoteModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}

export default memo(B2BSection);