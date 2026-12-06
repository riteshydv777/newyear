export const product = {
  id: 'make-your-wish-sky-lantern',
  name: 'Celestial Wish Lantern — Single Pack',
  currency: 'INR',
  price: 199,
  stockUnits: 150,
  maxQuantityPerOrder: 20,
  description:
    'A hand-finished sky lantern made for one night of wishes. Write a dream, light the lantern, and let it rise into the New Year sky, where release is permitted and safe.',
  details: [
    { label: 'Material', value: '100% Wire-Free Organic Bamboo & Flame-Retardant Rice Paper' },
    { label: 'Dimensions', value: 'Height 85 cm · Flight Diameter 45 cm' },
    { label: 'Flame', value: 'Clean organic non-drip beeswax fuel cell (10-12 min flight)' },
  ],
  images: [
    { src: '/images/product-1.png', alt: 'A single ivory sky lantern glowing warmly against a midnight-black background' },
    { src: '/images/product-2.png', alt: 'Close-up of the textured rice paper and gold frame of the sky lantern' },
    { src: '/images/product-3.png', alt: 'A sky lantern resting by a calm night lake, golden light reflected on the water' },
  ],
} as const;

export const maxPurchasableQuantity = Math.min(product.maxQuantityPerOrder, product.stockUnits);

export function formatPrice(amount: number, currency: string = product.currency) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}
