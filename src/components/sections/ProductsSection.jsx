import { memo } from 'react';
import { useContent } from '../../shared/hooks/useContent';
import cafeImg from '../../assets/cafe.jpeg';
import cacaoImg from '../../assets/cacao.png';
import otrosImg from '../../assets/otros-productos.jpeg';

function ProductsSection() {
  const { products } = useContent();

  return (
    <section id="products" className="products-section">
      <div className="section-inner">
        <div className="products-header">
          <div>
            <span className="section-label">05 — {products.eyebrow}</span>
            <h2 className="section-title">
              {products.title.split(' ').slice(0, -1).join(' ')}<br />
              <em>{products.title.split(' ').slice(-1)}</em>
            </h2>
          </div>
          <p>{products.description}</p>
        </div>
        
        <div className="products-grid">
          {products.items.map((item, i) => (
            <div key={i} className="product-card" style={i === 0 ? {} : { transitionDelay: `${i * 0.1}s` }}>
              <div 
                className="product-img"
                role="img"
                aria-label={item.name}
                style={{
                  background: i === 0 
                    ? `url('${cafeImg}') center/cover`
                    : i === 1
                    ? `url('${cacaoImg}') center/cover`
                    : `url('${otrosImg}') center/cover`
                }}
              ></div>
              <div className="product-overlay">
                <span className="product-tag">
                  {i === 0 ? 'Premium Export' : i === 1 ? 'Single Origin' : 'Agro Export'}
                </span>
                <h3 className="product-name">{item.name}</h3>
                <p className="product-desc">{item.sub}</p>
              </div>
              <div className="product-arrow">↗</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(ProductsSection);