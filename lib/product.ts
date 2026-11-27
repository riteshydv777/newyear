export const product = {
  id: 'make-your-wish-sky-lantern',
  name: 'MAKE YOUR WISH — Sky Lantern',
  currency: 'INR',
  price: 1499,
  stockUnits: 120,
  maxQuantityPerOrder: 10,
  description:
    'A hand-finished sky lantern made for one night of wishes. Write a dream, light the lantern, and let it rise into the New Year sky, where release is permitted and safe.',
  details: [
    { label: 'Material', value: 'Ivory rice paper with a fine gold-finished frame' },
    { label: 'Dimensions', value: 'Height 80 cm when open · Base 30 cm' },
    { label: 'Flame', value: 'Contains an open flame. Adult supervision required.' },
  ],
  images: [
    { src: '/images/product-1.png', alt: 'A single ivory sky lantern glowing warmly against a midnight-black background' },
    { src: '/images/product-2.png', alt: 'Close-up of the textured rice paper and gold frame of the sky lantern' },
    { src: '/images/product-3.png', alt: 'A sky lantern resting by a calm night lake, golden light reflected on the water' },
  ],
} as const

export const maxPurchasableQuantity = Math.min(product.maxQuantityPerOrder, product.stockUnits)

export function formatPrice(amount: number, currency: string = product.currency) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
}
