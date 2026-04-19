import { useState, memo } from 'react';
import { useContent } from '../../shared/hooks/useContent';
import { cn } from '../../shared/utils/cn';
import camposImg from '../../assets/campos.png';

const ACCENT_MAP = {
  green: 'border-l-sage',
  magenta: 'border-l-brand-purple',
  gold: 'border-l-gold',
  orange: 'border-l-terracotta',
};

const TABS = [
  { id: 'what', labelES: 'Qué hacemos',   labelEN: 'What We Do',  labelAR: 'ما نفعله' },
  { id: 'who',  labelES: 'Quiénes somos', labelEN: 'Who We Are',  labelAR: 'من نحن'   },
];

function WhatSection() {
  const [active, setActive] = useState('what');
  const { about, language } = useContent();
  const isES = language === 'es';
  const isAR = language === 'ar';

  const tabLabel = (tab) => isES ? tab.labelES : isAR ? tab.labelAR : tab.labelEN;

  return (
    <section id="about" className="what-section">
      <div className="section-inner">
        <div className="what-grid">
          <div className="what-text">
            <span className="section-label">
              0{TABS.findIndex(t => t.id === active) + 2} — {isES ? (active === 'what' ? 'Qué hacemos' : 'Quiénes somos') : isAR ? (active === 'what' ? 'ما نفعله' : 'من نحن') : (active === 'what' ? 'What We Do' : 'Who We Are')}
            </span>
            
            {active === 'what' && (
              <div role="tabpanel" id="panel-what" aria-labelledby="tab-what">
                <h2 className="section-title">
                  {about.whatWeDo.description}
                </h2>
                <p>{about.whatWeDo.body[0]}</p>
                <p>{about.whatWeDo.body[1]}</p>
              </div>
            )}

            {active === 'who' && (
              <div role="tabpanel" id="panel-who" aria-labelledby="tab-who">
                <div className="who-header">
                  <h2 className="section-title">
                    {about.whoWeAre.intro}
                  </h2>
                </div>
                <div className="who-pillars who-pillars--2col">
                  {about.whoWeAre.pillars.slice(0, 4).map((pillar, i) => (
                    <div 
                      key={i} 
                      className={cn('pillar', ACCENT_MAP[pillar.accent] || 'border-l-gold')}
                    >
                      <div className="pillar-icon">
                        {i === 0 ? '🌱' : i === 1 ? '🌍' : i === 2 ? '🔗' : '🤝'}
                      </div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="what-visual">
            {active === 'what' ? (
              <>
                <div className="what-img-main"></div>
                <div className="what-img-accent"></div>
                <div className="what-stat">
                  <div className="what-stat-num">{isES ? 'Directo' : isAR ? 'مباشر' : 'Direct'}</div>
                  <div className="what-stat-text">{isES ? 'Desde la finca' : isAR ? 'من المزرعة' : 'Farm Sourcing'}</div>
                </div>
              </>
            ) : (
              <div className="what-img-main" style={{ width: '100%', height: '100%', backgroundImage: `url('${camposImg}')` }}></div>
            )}
          </div>
        </div>

        <div className="flex border-b border-earth/10 mt-12" style={{ gap: '16px' }} role="tablist" aria-label={isES ? 'Secciones de contenido' : 'Content sections'}>
          {TABS.map((tab) => (
            <button 
              key={tab.id} 
              role="tab"
              aria-selected={active === tab.id}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={cn(
                'px-6 py-3 text-sm font-semibold uppercase transition-all border-b-2 -mb-px',
                active === tab.id 
                  ? 'text-coffee border-gold' 
                  : 'text-earth/40 border-transparent hover:text-coffee',
              )}
              style={{ padding: '12px 24px' }}
            >
              {tabLabel(tab)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(WhatSection);