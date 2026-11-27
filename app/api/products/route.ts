import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';
import { cacheRemember, cacheDel } from '@/lib/cache';

export async function GET() {
  try {
    // Cache for 300 seconds (5 minutes). Under high traffic, MySQL is hit only once every 5 mins!
    const formatted = await cacheRemember('products:all', 300, async () => {
      const products = await query<any[]>('SELECT * FROM products ORDER BY price ASC');
      return products.map((p) => ({
        ...p,
        details: typeof p.details_json === 'string' ? JSON.parse(p.details_json) : p.details_json,
        images: typeof p.images_json === 'string' ? JSON.parse(p.images_json) : p.images_json,
      }));
    });

    return NextResponse.json(
      { success: true, products: formatted },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      }
    );
  } catch (error: any) {
    console.error('Products fetch error:', error);
    return NextResponse.json({ error: error.message || 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
    }

    const body = await request.json();
    const { id, name, slug, tagline, price, original_price, stock_units, badge, description, details, images } = body;

    if (!id || !name || !price) {
      return NextResponse.json({ error: 'ID, name, and price are required' }, { status: 400 });
    }

    await query(
      `INSERT INTO products (id, name, slug, tagline, price, original_price, stock_units, badge, description, details_json, images_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        name,
        slug || id,
        tagline || '',
        price,
        original_price || price,
        stock_units ?? 50,
        badge || '',
        description || '',
        JSON.stringify(details || []),
        JSON.stringify(images || []),
      ]
    );

    // Invalidate product cache so changes appear immediately
    await cacheDel('products:all');

    return NextResponse.json({ success: true, message: 'Product created successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
