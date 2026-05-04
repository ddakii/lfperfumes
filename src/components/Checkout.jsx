import { useState } from 'react';
import './Checkout.css';

const API_URL = '/api';

export default function Checkout({ isOpen, onClose, cart, onOrderComplete }) {
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(null);

  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError('Your cart is empty');
      return;
    }

    setSubmitting(true);

    try {
      const orderData = {
        customerName: formData.customerName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        notes: formData.notes.trim(),
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          brand: item.brand,
          price: item.price,
          quantity: item.quantity
        })),
        total
      };

      const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      const raw = await res.text();
      let data = {};
      if (raw) {
        try {
          data = JSON.parse(raw);
        } catch {
          throw new Error('Server returned an invalid response. Please try again.');
        }
      }

      if (!res.ok) {
        throw new Error(data.error || `Failed to place order (HTTP ${res.status})`);
      }

      setOrderSuccess({ orderId: data.orderId, message: data.message });
      setFormData({ customerName: '', email: '', phone: '', address: '', city: '', notes: '' });
      onOrderComplete?.();
    } catch (err) {
      setError(err.message || 'Could not connect to server. Make sure the backend is running.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setOrderSuccess(null);
    setError('');
    onClose();
  };

  return (
    <>
      <div
        className={`checkout-overlay ${isOpen ? 'checkout-overlay--visible' : ''}`}
        onClick={handleClose}
        aria-hidden="true"
      />
      <aside className={`checkout ${isOpen ? 'checkout--open' : ''}`} role="dialog" aria-label="Checkout">
        <div className="checkout__header">
          <h2>Checkout</h2>
          <button className="checkout__close" onClick={handleClose} aria-label="Close checkout">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="checkout__content">
          {orderSuccess ? (
            <div className="checkout__success">
              <div className="checkout__success-icon">✓</div>
              <h3>Order Placed!</h3>
              <p>Order #{orderSuccess.orderId}</p>
              <p className="checkout__success-message">{orderSuccess.message}</p>
              <button className="checkout__success-btn" onClick={handleClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="checkout__form">
              <div className="checkout__section">
                <h3>Shipping Details</h3>
                <div className="checkout__field">
                  <label htmlFor="customerName">Full Name *</label>
                  <input
                    type="text"
                    id="customerName"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>
                <div className="checkout__field">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>
                <div className="checkout__field">
                  <label htmlFor="phone">Phone *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+1 234 567 890"
                  />
                </div>
                <div className="checkout__field">
                  <label htmlFor="address">Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    placeholder="Street address"
                  />
                </div>
                <div className="checkout__field">
                  <label htmlFor="city">City *</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="New York"
                  />
                </div>
                <div className="checkout__field">
                  <label htmlFor="notes">Order Notes</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="2"
                    placeholder="Special delivery instructions..."
                  />
                </div>
              </div>

              <div className="checkout__section checkout__payment">
                <h3>Payment Method</h3>
                <div className="checkout__cod">
                  <span className="checkout__cod-badge">Cash on Delivery (COD)</span>
                  <p>Pay when your order arrives. No online payment required.</p>
                </div>
              </div>

              <div className="checkout__section checkout__summary">
                <h3>Order Summary</h3>
                <ul className="checkout__items">
                  {cart.map((item, i) => (
                    <li key={i} className="checkout__item">
                      <span>{item.name} × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <div className="checkout__total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {error && <p className="checkout__error">{error}</p>}

              <button
                type="submit"
                className="checkout__submit"
                disabled={submitting || cart.length === 0}
              >
                {submitting ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}
