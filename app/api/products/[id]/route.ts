import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const products = await query<any[]>('SELECT * FROM products WHERE id = ?', [id]);
    if (products.length === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    const p = products[0];
    return NextResponse.json({
      success: true,
      product: {
        ...p,
        details: typeof p.details_json === 'string' ? JSON.parse(p.details_json) : p.details_json,
        images: typeof p.images_json === 'string' ? JSON.parse(p.images_json) : p.images_json,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { name, price, original_price, stock_units, badge, description, details, images } = body;

    await query(
      `UPDATE products SET
         name = COALESCE(?, name),
         price = COALESCE(?, price),
         original_price = COALESCE(?, original_price),
         stock_units = COALESCE(?, stock_units),
         badge = COALESCE(?, badge),
         description = COALESCE(?, description),
         details_json = COALESCE(?, details_json),
         images_json = COALESCE(?, images_json)
       WHERE id = ?`,
      [
        name,
        price,
        original_price,
        stock_units,
        badge,
        description,
        details ? JSON.stringify(details) : null,
        images ? JSON.stringify(images) : null,
        id,
      ]
    );

    return NextResponse.json({ success: true, message: 'Product updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { id } = await params;
    await query('DELETE FROM products WHERE id = ?', [id]);
    return NextResponse.json({ success: true, message: 'Product deleted' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
