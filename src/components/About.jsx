import { ABOUT_IMAGE, ABOUT_IMAGE_FALLBACK } from '../data/images';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__container">
        <div className="about__content">
          <p className="about__eyebrow">Our Story</p>
          <h2 className="about__title">LF Perfumes</h2>
          <div className="about__text">
            <p>
              At LF Perfumes, we believe that fragrance is more than a scent—it's an expression 
              of identity, a memory in a bottle, a touch of luxury for everyday life.
            </p>
            <p>
              We curate only the most authentic, premium fragrances from the world's finest houses. 
              Every bottle in our collection is sourced directly from authorized distributors, 
              ensuring you receive genuine products worthy of your trust.
            </p>
            <p>
              From iconic classics to bold new creations, discover fragrances that tell your story. 
              Experience the art of luxury perfumery, delivered with care to your door.
            </p>
          </div>
        </div>
        <div className="about__image">
          <img 
            src={ABOUT_IMAGE} 
            alt="Luxury perfume collection"
            onError={(e) => { e.target.onerror = null; e.target.src = ABOUT_IMAGE_FALLBACK; }}
          />
          <div className="about__image-accent" />
        </div>
      </div>
    </section>
  );
}
