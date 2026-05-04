import { HERO_BG, HERO_BG_FALLBACK } from '../data/images';
import './Hero.css';

export default function Hero() {
  const scrollToShop = () => {
    const el = document.getElementById('shop');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <div
        className="hero__bg"
        style={{ backgroundImage: `url('${HERO_BG}'), url('${HERO_BG_FALLBACK}')` }}
      />
      <div className="hero__overlay" />
      <div className="hero__content">
        <p className="hero__eyebrow">Luxury Fragrances</p>
        <h1 className="hero__title">LF Perfumes</h1>
        <p className="hero__tagline">Discover Luxury Fragrances</p>
        <p className="hero__description">
          Curated collection of the world's most exclusive scents.
          Where artistry meets aroma.
        </p>
        <button className="hero__cta" onClick={scrollToShop}>
          Shop Now
        </button>
      </div>
      <div className="hero__scroll-indicator">
        <span></span>
      </div>
    </section>
  );
}
