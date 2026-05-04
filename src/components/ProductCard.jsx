import './ProductCard.css';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-card__image">
        <img 
          src={product.imageLocal || product.image} 
          alt={product.name} 
          loading="lazy"
          onError={(e) => { e.target.onerror = null; e.target.src = product.image; }}
        />
        <div className="product-card__overlay">
          <button
            className="product-card__btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
      <div className="product-card__info">
        <p className="product-card__brand">{product.brand}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">${product.price}</p>
      </div>
    </article>
  );
}
