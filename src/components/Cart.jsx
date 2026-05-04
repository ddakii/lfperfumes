import './Cart.css';

export default function Cart({ isOpen, onClose, cart, onRemoveItem, onCheckout }) {
  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <div 
        className={`cart-overlay ${isOpen ? 'cart-overlay--visible' : ''}`} 
        onClick={onClose} 
        aria-hidden="true" 
      />
      <aside className={`cart ${isOpen ? 'cart--open' : ''}`} role="dialog" aria-label="Shopping cart">
        <div className="cart__header">
          <h3>Your Cart</h3>
          <button className="cart__close" onClick={onClose} aria-label="Close cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="cart__content">
          {cart.length === 0 ? (
            <p className="cart__empty">Your cart is empty</p>
          ) : (
            <>
              <ul className="cart__items">
                {cart.map((item, index) => (
                  <li key={`${item.id}-${index}`} className="cart__item">
                    <div className="cart__item-image">
                      <img 
                        src={item.imageLocal || item.image} 
                        alt={item.name}
                        onError={(e) => { e.target.onerror = null; e.target.src = item.image; }}
                      />
                    </div>
                    <div className="cart__item-details">
                      <p className="cart__item-brand">{item.brand}</p>
                      <p className="cart__item-name">{item.name}</p>
                      <p className="cart__item-price">${item.price} × {item.quantity}</p>
                    </div>
                    <button 
                      className="cart__item-remove"
                      onClick={() => onRemoveItem(index)}
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>

              <div className="cart__footer">
                <div className="cart__total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button className="cart__checkout" onClick={onCheckout}>Proceed to Checkout</button>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
