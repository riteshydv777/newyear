import { query } from './db';
import { cacheRemember } from './cache';
import { FALLBACK_PRODUCTS, type ProductItem } from './products-shared';

export type { ProductItem, ProductDetail, ProductImage } from './products-shared';
export { FALLBACK_PRODUCTS };

export async function getProductsCached(): Promise<ProductItem[]> {
  try {
    return await cacheRemember<ProductItem[]>('products:all', 300, async () => {
      const products = await query<any[]>('SELECT * FROM products ORDER BY price ASC');
      if (!products || products.length === 0) return FALLBACK_PRODUCTS;

      return products.map((p) => ({
        ...p,
        price: Number(p.price),
        original_price: Number(p.original_price || p.price),
        rating: Number(p.rating || 4.9),
        reviews_count: Number(p.reviews_count || 120),
        stock_units: Number(p.stock_units ?? 0),
        details: typeof p.details_json === 'string' ? JSON.parse(p.details_json) : p.details_json || [],
        images: typeof p.images_json === 'string' ? JSON.parse(p.images_json) : p.images_json || [],
      }));
    });
  } catch (error) {
    console.error('Products cache/DB fallback triggered:', error);
    return FALLBACK_PRODUCTS;
  }
}
