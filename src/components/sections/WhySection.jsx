import { memo } from 'react';
import { useContent } from '../../shared/hooks/useContent';

const DIFFERENTIALS_ES = [
  { key: 'sourcing',      title: 'Sourcing directo desde origen',     desc: 'Relación directa con productores colombianos, sin intermediarios innecesarios.' },
  { key: 'traceability', title: 'Trazabilidad completa',              desc: 'Visibilidad total del producto desde la finca hasta el destino final.' },
  { key: 'compliance',   title: 'Cumplimiento internacional',         desc: 'Operaciones alineadas con estándares y certificaciones de mercados globales.' },
  { key: 'relationships',title: 'Relaciones a largo plazo',           desc: 'Partnerships sostenibles con productores comprometidos con la calidad.' },
  { key: 'products',     title: 'Productos sostenibles y premium',    desc: 'Selección curada que cumple los más altos estándares de calidad.' },
];

const DIFFERENTIALS_EN = [
  { key: 'sourcing',      title: 'Direct sourcing from origin',        desc: 'Direct relationship with Colombian producers, without unnecessary intermediaries.' },
  { key: 'traceability', title: 'Complete traceability',               desc: 'Total visibility of the product from the farm to the final destination.' },
  { key: 'compliance',   title: 'International compliance',            desc: 'Operations aligned with standards and certifications of global markets.' },
  { key: 'relationships',title: 'Long-term relationships',             desc: 'Sustainable partnerships with producers committed to quality.' },
  { key: 'products',     title: 'Sustainable & premium products',      desc: 'Curated selection that meets the highest quality standards.' },
];

const DIFFERENTIALS_AR = [
  { key: 'sourcing',      title: 'المصادر المباشرة من الأصل',         desc: 'علاقة مباشرة مع المنتجين الكولومبيين، دون وسطاء غير ضروريين.' },
  { key: 'traceability', title: 'تتبع كامل',                      desc: 'رؤية كاملة للمنتج من المزرعة حتى الوجهة النهائية.' },
  { key: 'compliance',   title: 'الامتثال الدولي',                 desc: 'عمليات متوافقة مع معايير وشهادات الأسواق العالمية.' },
  { key: 'relationships',title: 'علاقات طويلة الأمد',              desc: 'شراكات مستدامة مع منتجين ملتزمين بالجودة.' },
  { key: 'products',     title: 'منتجات مستدامة وبريميوم',       desc: 'اختيار مدروس يلبي أعلى معايير الجودة.' },
];

function WhySection() {
  const { language } = useContent();
  const isES = language === 'es';
  const isAR = language === 'ar';

  const differentials = isES ? DIFFERENTIALS_ES : isAR ? DIFFERENTIALS_AR : DIFFERENTIALS_EN;

  return (
    <section id="why" className="why-section">
      <div className="section-inner">
        <div className="why-grid">
          <div className="why-left">
            <span className="section-label">04 — {isES ? 'Por qué Colombia Essence' : isAR ? 'لماذا Colombia Essence' : 'Why Colombia Essence'}</span>
            <h2 className="section-title">
              {isES ? 'No solo productos —' : isAR ? 'ليس فقط منتجات —' : 'Not just products —'}<br />
              {isES ? 'un sistema, un origen,' : isAR ? 'نظام، منشأ،' : 'a system, an origin,'}<br />
              <em>{isES ? 'una relación' : isAR ? 'علاقة' : 'a relationship'}</em>
            </h2>
            <p className="why-tagline">
              "{isES ? 'Reducimos el riesgo de cada operación con trazabilidad, cumplimiento y control desde el origen.' : isAR ? 'نخفف مخاطر كل عملية بالتتبع والامتثال و التحكم من المنشأ.' : 'We reduce the risk of each operation with traceability, compliance and control from origin.'}"
            </p>
            
            <div className="differentials">
              {differentials.map((diff, i) => (
                <div key={i} className="diff-item">
                  <div className="diff-check">✓</div>
                  <div className="diff-text">
                    <strong>{diff.title}</strong>
                    <span>{diff.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="why-img"></div>
        </div>
      </div>
    </section>
  );
}

export default memo(WhySection);