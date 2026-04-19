import { useState } from 'react';
import { useContent } from '../../shared/hooks/useContent';
import { cn } from '../../shared/utils/cn';

const ACCENT_MAP = {
  green: 'border-l-brand-green', magenta: 'border-l-brand-magenta',
  gold:  'border-l-brand-gold',  orange:  'border-l-brand-orange',
};

const TABS = [
  { id: 'what', labelES: 'Qué hacemos',  labelEN: 'What we do',  labelAR: 'ما نفعله'    },
  { id: 'who',  labelES: 'Quiénes somos', labelEN: 'Who we are',  labelAR: 'من نحن'       },
];

export default function AboutSection() {
  const [active, setActive] = useState('what');
  const { about, language } = useContent();
  const isES = language === 'es';
  const isAR = language === 'ar';

  const tabLabel = (tab) => isES ? tab.labelES : isAR ? tab.labelAR : tab.labelEN;

  return (
    <section id="about" className="py-20 px-[10%]">
      <div className="flex border-b border-gray-200 mb-10">
        {TABS.map((tab) => (
          <button 
            key={tab.id} 
            onClick={() => setActive(tab.id)}
            className={cn(
              'px-6 py-3 text-sm font-semibold uppercase transition-all border-b-2 -mb-px',
              active === tab.id 
                ? 'text-brand-purple border-brand-gold' 
                : 'text-gray-400 border-transparent hover:text-brand-purple',
            )}
          >
            {tabLabel(tab)}
          </button>
        ))}
      </div>

      {active === 'what' && (
        <div>
          <h2 className="section-title">{about.whatWeDo.title}</h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mb-4">
            {about.whatWeDo.description}
          </p>
          {about.whatWeDo.body.map((p, i) => (
            <p key={i} className="text-gray-500 text-base leading-relaxed max-w-3xl mb-3">
              {p}
            </p>
          ))}
          <a href={about.whatWeDo.cta.href} className="btn-primary mt-6 inline-block">
            {about.whatWeDo.cta.label}
          </a>
        </div>
      )}

      {active === 'who' && (
        <div>
          <h2 className="section-title">{about.whoWeAre.title}</h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mb-8">
            {about.whoWeAre.intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {about.whoWeAre.pillars.map((pillar, i) => (
              <div 
                key={i} 
                className={cn('border-l-4 pl-5', ACCENT_MAP[pillar.accent])}
              >
                <h4 className="text-lg font-semibold mb-2 text-brand-purple">{pillar.title}</h4>
                <p className="text-gray-500 leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}