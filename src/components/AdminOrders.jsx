import { useState, useEffect } from 'react';
import './AdminOrders.css';

const API_URL = '/api';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/orders`);
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders);
      } else {
        setError(data.error || 'Failed to load orders');
      }
    } catch (err) {
      setError('Could not connect to server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    return d.toLocaleString();
  };

  const goHome = () => {
    window.location.hash = '';
    window.scrollTo(0, 0);
  };

  return (
    <div className="admin">
      <div className="admin__container">
        <div className="admin__header">
          <button className="admin__back" onClick={goHome}>← Back to Store</button>
          <h1>Orders</h1>
          <p className="admin__subtitle">LF Perfumes - Order Management</p>
        </div>

        {loading ? (
          <p className="admin__loading">Loading orders...</p>
        ) : error ? (
          <div className="admin__error">
            <p>{error}</p>
            <button onClick={fetchOrders}>Retry</button>
          </div>
        ) : orders.length === 0 ? (
          <p className="admin__empty">No orders yet</p>
        ) : (
          <div className="admin__orders">
            {orders.map((order) => {
              const items = typeof order.items === 'string' ? JSON.parse(order.items || '[]') : order.items || [];
              return (
                <div key={order.id} className="admin__order">
                  <div className="admin__order-header">
                    <span className="admin__order-id">Order #{order.id}</span>
                    <span className="admin__order-date">{formatDate(order.created_at)}</span>
                    <span className={`admin__order-status admin__order-status--${order.status || 'pending'}`}>
                      {order.status || 'pending'}
                    </span>
                  </div>
                  <div className="admin__order-customer">
                    <p><strong>{order.customer_name}</strong></p>
                    <p>{order.email}</p>
                    <p>{order.phone}</p>
                    <p>{order.address}, {order.city}</p>
                    {order.notes && <p className="admin__order-notes">Note: {order.notes}</p>}
                  </div>
                  <div className="admin__order-items">
                    <strong>Items:</strong>
                    <ul>
                      {items.map((item, i) => (
                        <li key={i}>
                          {item.name} ({item.brand}) × {item.quantity} — ${(item.price * item.quantity).toFixed(2)}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="admin__order-total">
                    Total: <strong>${parseFloat(order.total).toFixed(2)}</strong>
                  </div>
                  <div className="admin__order-payment">
                    Payment: Cash on Delivery (COD)
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
