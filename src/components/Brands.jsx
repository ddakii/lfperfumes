import { brands } from '../data/products';
import './Brands.css';

export default function Brands() {
  return (
    <section id="brands" className="brands">
      <div className="brands__container">
        <div className="brands__header">
          <p className="brands__eyebrow">Our Partners</p>
          <h2 className="brands__title">Featured Brands</h2>
          <p className="brands__subtitle">The world's most prestigious fragrance houses</p>
        </div>

        <div className="brands__grid">
          {brands.map((brand, index) => (
            <div key={index} className="brand-card">
              <div className="brand-card__image">
                <img 
                  src={brand.logoLocal || brand.logo} 
                  alt={brand.name} 
                  loading="lazy"
                  onError={(e) => { e.target.onerror = null; e.target.src = brand.logo; }}
                />
                <div className="brand-card__overlay" />
              </div>
              <p className="brand-card__name">{brand.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
