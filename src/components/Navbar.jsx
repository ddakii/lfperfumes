import { useState } from 'react';
import './Navbar.css';

export default function Navbar({ cartCount, onCartClick, searchQuery, onSearchChange }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar__container">
        <a href="#" className="navbar__logo" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
         <img src="/images/IMG_2834.png" alt="LF Perfumes" className="navbar__logo-img" />
        </a>

        <div className={`navbar__links ${mobileMenuOpen ? 'navbar__links--open' : ''}`}>
          <button onClick={() => scrollToSection('hero')} className="navbar__link">Home</button>
          <button onClick={() => scrollToSection('shop')} className="navbar__link">Shop</button>
          <button onClick={() => scrollToSection('brands')} className="navbar__link">Brands</button>
          <button onClick={() => scrollToSection('contact')} className="navbar__link">Contact</button>
          
          <div className="navbar__search">
            <input
              type="search"
              placeholder="Search fragrances..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="navbar__search-input"
            />
          </div>

          <button 
            className="navbar__cart-btn"
            onClick={onCartClick}
            aria-label="Open cart"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && <span className="navbar__cart-count">{cartCount}</span>}
          </button>
        </div>

        <button 
          className="navbar__toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
