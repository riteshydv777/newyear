export interface ProductDetail {
  label: string;
  value: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductItem {
  id: string;
  name: string;
  slug?: string;
  tagline: string;
  price: number;
  original_price: number;
  rating: number;
  reviews_count: number;
  stock_units: number;
  badge?: string;
  description: string;
  details: ProductDetail[];
  images: ProductImage[];
  is_featured?: boolean | number;
}

export const FALLBACK_PRODUCTS: ProductItem[] = [
  {
    id: 'make-your-wish-sky-lantern',
    name: 'Celestial Wish Lantern — Single Pack',
    slug: 'make-your-wish-sky-lantern',
    tagline: '1 Eco-Bamboo Sky Lantern • Free Gold Wish Inscription',
    price: 199,
    original_price: 299,
    rating: 4.9,
    reviews_count: 486,
    stock_units: 150,
    badge: 'Best Seller',
    description:
      'A hand-crafted celestial lantern created specifically for New Year midnight wish release. Constructed from certified flame-retardant ivory rice paper, 100% wire-free organic bamboo ribs, and a clean-burning beeswax fuel cell. Includes complimentary golden calligraphy wish inscription.',
    details: [
      { label: 'Quantity', value: '1 Celestial Sky Lantern + Non-Drip Fuel Cell' },
      { label: 'Craft', value: '100% Wire-Free Organic Bamboo & Flame-Retardant Rice Paper' },
      { label: 'Wish Service', value: 'Complimentary Gold Calligraphy Wish Inscription' },
    ],
    images: [
      { src: '/images/product-1.png', alt: 'Ivory sky lantern glowing against night sky' },
      { src: '/images/product-2.png', alt: 'Close-up of golden textured rice paper' },
    ],
    is_featured: true,
  },
  {
    id: 'twin-star-duo-lantern',
    name: 'Twin Star Celebration Duo — Pack of 2',
    slug: 'twin-star-duo-lantern',
    tagline: '2 Harmonized Sky Lanterns • Couples & Family Pack',
    price: 349,
    original_price: 599,
    rating: 5.0,
    reviews_count: 312,
    stock_units: 100,
    badge: 'Best Value',
    description:
      'Double the wonder for you and your partner, family member, or best friend. Includes two harmonized celestial bamboo lanterns, dual calligraphy wish slips, and paired lighting wicks to release together as the New Year countdown strikes zero.',
    details: [
      { label: 'Quantity', value: '2 Matching Celestial Sky Lanterns + 2 Fuel Cells' },
      { label: 'Bonus Gift', value: 'Gold Metallic Wish Marker & Keepsake Wish Card' },
      { label: 'Safety', value: '100% Wire-Free Bamboo & DIN 4102-B1 Flame Tested' },
    ],
    images: [
      { src: '/images/product-2.png', alt: 'Twin lanterns glowing side by side' },
      { src: '/images/product-1.png', alt: 'Single glowing lantern' },
    ],
    is_featured: true,
  },
];
