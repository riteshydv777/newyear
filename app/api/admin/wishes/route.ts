import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const wishes = await query<any[]>(`
      SELECT o.id, o.order_number, o.customer_name, o.customer_email, o.customer_phone,
             o.city, o.custom_wish, o.wish_tag, o.order_status, o.created_at,
             (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) as lantern_count
      FROM orders o
      WHERE o.custom_wish IS NOT NULL AND o.custom_wish != ''
      ORDER BY o.created_at DESC
    `);

    return NextResponse.json({ success: true, wishes });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { orderId, orderStatus } = await request.json();
    if (!orderId || !orderStatus) {
      return NextResponse.json({ error: 'Missing orderId or orderStatus' }, { status: 400 });
    }

    await query('UPDATE orders SET order_status = ? WHERE id = ?', [orderStatus, orderId]);

    return NextResponse.json({ success: true, message: `Wish status updated to ${orderStatus}` });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
