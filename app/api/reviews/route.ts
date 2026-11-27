import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';

export async function GET() {
  try {
    const reviews = await query<any[]>('SELECT * FROM reviews ORDER BY created_at DESC LIMIT 20');
    return NextResponse.json({ success: true, reviews });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    const { author_name, city, rating, title, comment, wish_highlight, product_id } = await request.json();

    if (!comment || !rating) {
      return NextResponse.json({ error: 'Rating and comment are required' }, { status: 400 });
    }

    const name = session ? session.name : (author_name || 'Verified Buyer');

    await query(
      `INSERT INTO reviews (product_id, author_name, city, rating, title, comment, wish_highlight, verified_purchase)
       VALUES (?, ?, ?, ?, ?, ?, ?, TRUE)`,
      [product_id || 'make-your-wish-sky-lantern', name, city || 'India', Number(rating) || 5, title || '', comment, wish_highlight || '']
    );

    return NextResponse.json({ success: true, message: 'Review submitted! Thank you for sharing your experience.' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
