import { CheckCircle } from 'lucide-react';
import { useContent } from '../../shared/hooks/useContent';

export default function SustainabilitySection() {
  const { sustainability } = useContent();

  return (
    <section id="impact" className="px-[10%] py-20">
      <div className="impact-box">
        <p className="text-xs tracking-[0.35em] uppercase text-brand-cyan mb-2">{sustainability.eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">{sustainability.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <p className="text-white text-lg leading-relaxed">{sustainability.body}</p>
          </div>
          <div>
            <ul className="space-y-4">
              {sustainability.highlights.map((h, index) => (
                <li key={index} className="flex items-center gap-3 text-white">
                  <CheckCircle size={20} className="text-brand-cyan flex-shrink-0" />
                  <span className="text-base">{h.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}