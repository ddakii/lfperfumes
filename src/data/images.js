/**
 * Central image paths - use these anywhere in the app
 * Add your own photos to public/images/ and reference them here
 */
export const IMAGES = {
  base: '/images',
  products: '/images/products',
  brands: '/images/brands',
  hero: '/images/hero',
  about: '/images/about',
  general: '/images/general'
};

// Hero background - local image tried first, Unsplash as fallback
export const HERO_BG = `${IMAGES.hero}/hero.png`;
export const HERO_BG_FALLBACK = 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&q=85';

// About section image
export const ABOUT_IMAGE = `${IMAGES.about}/about.jpg`;
export const ABOUT_IMAGE_FALLBACK = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80';

/**
 * Get image URL - uses local file if you've added it, otherwise fallback
 */
export function getImage(path, fallback = '') {
  return path || fallback;
}
