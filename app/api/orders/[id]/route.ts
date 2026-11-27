import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getAuthSession();

    const orders = await query<any[]>(
      `SELECT o.*, 
        (SELECT JSON_ARRAYAGG(
          JSON_OBJECT(
            'id', oi.id,
            'product_id', oi.product_id,
            'product_name', oi.product_name,
            'price', oi.price,
            'quantity', oi.quantity,
            'image_url', oi.image_url
          )
        ) FROM order_items oi WHERE oi.order_id = o.id) as items
      FROM orders o WHERE o.id = ? OR o.order_number = ?`,
      [id, id]
    );

    if (orders.length === 0) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const order = orders[0];
    order.items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items || [];

    // Check permission
    if (session && session.role !== 'admin' && order.user_id !== session.id && order.customer_email !== session.email) {
      return NextResponse.json({ error: 'Unauthorized to view this order' }, { status: 403 });
    }

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { order_status, payment_status, tracking_number } = body;

    await query(
      `UPDATE orders SET
         order_status = COALESCE(?, order_status),
         payment_status = COALESCE(?, payment_status),
         tracking_number = COALESCE(?, tracking_number)
       WHERE id = ? OR order_number = ?`,
      [order_status, payment_status, tracking_number, id, id]
    );

    return NextResponse.json({ success: true, message: 'Order updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
