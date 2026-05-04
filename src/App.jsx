import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Shop from './components/Shop';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import AdminOrders from './components/AdminOrders';

function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    const checkHash = () => setShowAdmin(window.location.hash === '#admin');
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id && p.name === product.name);
      if (existing) {
        return prev.map(p => 
          p.id === product.id && p.name === product.name 
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const openCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setCart([]);
  };

  if (showAdmin) {
    return <AdminOrders />;
  }

  return (
    <>
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main>
        <Hero />
        <Brands />
        <Shop 
          searchQuery={searchQuery}
          onAddToCart={addToCart}
        />
        <About />
        <Contact />
      </main>
      <Footer />
      <Cart 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)}
        cart={cart}
        onRemoveItem={removeFromCart}
        onCheckout={openCheckout}
      />
      <Checkout
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        onOrderComplete={handleOrderComplete}
      />
    </>
  );
}

export default App;
