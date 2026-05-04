import { useState, useMemo } from 'react';
import { products, brands } from '../data/products';
import ProductCard from './ProductCard';
import './Shop.css';

export default function Shop({ searchQuery = '', onAddToCart }) {
  const [filterBrand, setFilterBrand] = useState('all');

  const brandOptions = [
    { value: 'all', label: 'All Brands' },
    ...brands.map(b => ({ value: b.slug || b.name, label: b.name }))
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesBrand = filterBrand === 'all' || 
        product.brand === filterBrand ||
        product.category === filterBrand;
      
      const matchesSearch = !searchQuery || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesBrand && matchesSearch;
    });
  }, [filterBrand, searchQuery]);

  return (
    <section id="shop" className="shop">
      <div className="shop__container">
        <div className="shop__header">
          <p className="shop__eyebrow">Collection</p>
          <h2 className="shop__title">Shop Perfumes</h2>
          <p className="shop__subtitle">Handpicked luxury fragrances for the discerning connoisseur</p>
        </div>

        <div className="shop__controls">
          <div className="shop__filter">
            <label htmlFor="brand-filter">Filter by brand:</label>
            <select
              id="brand-filter"
              value={filterBrand}
              onChange={(e) => setFilterBrand(e.target.value)}
              className="shop__select"
            >
              {brandOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="shop__grid">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="shop__empty">No fragrances match your search. Try different filters.</p>
        )}
      </div>
    </section>
  );
}
