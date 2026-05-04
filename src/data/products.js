import { IMAGES } from './images';

// Use imageLocal (from /images/products/) if you add your own photos, otherwise image (Unsplash)
export const products = [
  {
    id: 1,
    name: "Lost Cherry",
    brand: "Tom Ford",
    price: 285,
    imageLocal: `${IMAGES.products}/lost-cherry.png`, // Add your photo to public/images/products/
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80",
    category: "Tom Ford"
  },
  {
    id: 2,
    name: "Donna Born in Roma",
    brand: "Valentino",
    price: 142,
    imageLocal: `${IMAGES.products}/donna.png`,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=80",
    category: "Valentino"
  },
  {
    id: 3,
    name: "Libre",
    brand: "Yves Saint Laurent",
    price: 165,
    imageLocal: `${IMAGES.products}/libre.png`,
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=400&q=80",
    category: "YSL"
  },
  {
    id: 4,
    name: "Le Male",
    brand: "Jean Paul Gaultier",
    price: 155,
    imageLocal: `${IMAGES.products}/le-male.png`,
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59dc2?w=400&q=80",
    category: "Jean Paul Gaultier"
  },
  {
    id: 5,
    name: "Ombre Nomade",
    brand: "Louis Vuitton",
    price: 350,
    imageLocal: `${IMAGES.products}/ombre-nomade.jpg`,
    image: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&q=80",
    category: "Louis Vuitton"
  },
  {
    id: 6,
    name: "Chanel N°5",
    brand: "Chanel",
    price: 165,
    imageLocal: `${IMAGES.products}/n5.png`,
    image: "https://images.unsplash.com/photo-1587017151856-7c5bbc37f9c4?w=400&q=80",
    category: "Chanel"
  }
];

export const brands = [
  { name: "Louis Vuitton", slug: "Louis Vuitton", logoLocal: `${IMAGES.brands}/louis-vuitton.jpg`, logo: "https://hips.hearstapps.com/hmg-prod/images/les-parfums-de-cologne-1650555404.jpg?crop=1xw:0.84375xh;center,top&resize=1200:*" },
  { name: "Tom Ford", slug: "Tom Ford", logoLocal: `${IMAGES.brands}/tom-ford.jpg`, logo: "https://i.pinimg.com/1200x/7b/4b/32/7b4b32559654c9094a0f99180d501f84.jpg" },
  { name: "Valentino", slug: "Valentino", logoLocal: `${IMAGES.brands}/valentino.jpg`, logo: "https://i.pinimg.com/736x/8a/ff/f0/8afff0766e0ee7e3cf990cf34d7ed775.jpg" },
  { name: "Yves Saint Laurent", slug: "YSL", logoLocal: `${IMAGES.brands}/ysl.jpg`, logo: "https://i.pinimg.com/736x/a2/01/91/a20191fb8274f5348e74a1f938b09634.jpg" },
  { name: "Jean Paul Gaultier", slug: "Jean Paul Gaultier", logoLocal: `${IMAGES.brands}/Jean Paul.jpg`, logo: "https://i.pinimg.com/1200x/20/f1/ba/20f1ba68c9f9f81493eb5ede01c19bc9.jpg" },
  { name: "Chanel", slug: "Chanel", logoLocal: `${IMAGES.brands}/chanel.jpg`, logo: "https://i.pinimg.com/1200x/12/f7/db/12f7db129a02b2c0711dc82d0fc2b3b8.jpg" }
];
