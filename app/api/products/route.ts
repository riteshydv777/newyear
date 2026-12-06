import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';
import { cacheDel } from '@/lib/cache';
import { getProductsCached } from '@/lib/products-data';

export async function GET() {
  try {
    const formatted = await getProductsCached();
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

    if (!name || price === undefined || price === null) {
      return NextResponse.json({ error: 'Product name and price are required' }, { status: 400 });
    }

    const cleanSlug =
      slug ||
      id ||
      String(name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') +
        '-' +
        Math.floor(100 + Math.random() * 900);

    await query(
      `INSERT INTO products (id, name, slug, tagline, price, original_price, stock_units, badge, description, details_json, images_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        cleanSlug,
        String(name).trim(),
        cleanSlug,
        tagline ? String(tagline).trim() : '100% Eco-Bamboo Sky Lantern',
        Number(price),
        Number(original_price || price),
        Number(stock_units ?? 50),
        badge ? String(badge).trim() : '',
        description ? String(description).trim() : 'Certified wire-free biodegradable sky lantern with free golden calligraphy wish inscription.',
        JSON.stringify(
          details || [
            { label: 'Craft', value: '100% Wire-Free Organic Bamboo & Flame-Retardant Rice Paper' },
            { label: 'Wish Service', value: 'Complimentary Gold Calligraphy Wish Inscription' },
          ]
        ),
        JSON.stringify(
          images || [{ src: '/images/product-1.png', alt: String(name).trim() }]
        ),
      ]
    );

    await Promise.allSettled([cacheDel('products:all'), cacheDel('stats:admin')]);
    revalidatePath('/');

    return NextResponse.json({ success: true, id: cleanSlug, message: 'Product created successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
