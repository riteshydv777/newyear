import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';
import { cacheDel } from '@/lib/cache';

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session || (session.role !== 'delivery' && session.role !== 'admin')) {
      return NextResponse.json({ error: 'Delivery partner login required' }, { status: 403 });
    }

    const whereClause = session.role === 'delivery' ? 'WHERE o.delivery_partner_id = ?' : 'WHERE o.delivery_partner_id IS NOT NULL';
    const params = session.role === 'delivery' ? [session.id] : [];

    const rows = await query<any[]>(
      `SELECT
        o.id, o.order_number, o.customer_name, o.customer_phone,
        o.shipping_address, o.city, o.state, o.postal_code,
        o.total_amount, o.payment_method, o.payment_status, o.order_status,
        o.delivery_verified, o.delivery_notes, o.tracking_number,
        o.assigned_at, o.out_for_delivery_at, o.delivered_at, o.created_at,
        dp.name as delivery_partner_name,
        (SELECT JSON_ARRAYAGG(
          JSON_OBJECT(
            'product_name', oi.product_name,
            'quantity', oi.quantity,
            'price', oi.price
          )
        ) FROM order_items oi WHERE oi.order_id = o.id) as items
      FROM orders o
      LEFT JOIN users dp ON dp.id = o.delivery_partner_id
      ${whereClause}
      ORDER BY
        CASE o.order_status
          WHEN 'out_for_delivery' THEN 1
          WHEN 'shipped' THEN 2
          WHEN 'inscribing_wish' THEN 3
          WHEN 'confirmed' THEN 4
          WHEN 'delivered' THEN 5
          ELSE 6
        END,
        o.created_at DESC`,
      params
    );

    const tasks = rows.map((row) => ({
      ...row,
      items: typeof row.items === 'string' ? JSON.parse(row.items) : row.items || [],
    }));

    return NextResponse.json({ success: true, tasks });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session || (session.role !== 'delivery' && session.role !== 'admin')) {
      return NextResponse.json({ error: 'Delivery partner login required' }, { status: 403 });
    }

    const { orderId, action, otp } = await request.json();
    if (!orderId || !action) {
      return NextResponse.json({ error: 'Order ID and action are required' }, { status: 400 });
    }

    const orders = await query<any[]>('SELECT * FROM orders WHERE id = ?', [orderId]);
    if (orders.length === 0) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    const order = orders[0];

    if (session.role === 'delivery' && order.delivery_partner_id !== session.id) {
      return NextResponse.json({ error: 'This order is not assigned to you' }, { status: 403 });
    }

    if (action === 'start_delivery') {
      await query(
        `UPDATE orders
         SET order_status = 'out_for_delivery',
             out_for_delivery_at = COALESCE(out_for_delivery_at, NOW())
         WHERE id = ?`,
        [orderId]
      );
      await cacheDel('stats:admin');
      return NextResponse.json({
        success: true,
        message: `Order ${order.order_number} marked Out for Delivery! Customer can now see live arrival update.`,
      });
    }

    if (action === 'verify_delivery') {
      const submittedOtp = String(otp || '').trim();
      if (!submittedOtp) {
        return NextResponse.json({ error: 'Please ask the customer for their 4-digit Delivery OTP.' }, { status: 400 });
      }

      if (order.delivery_otp && submittedOtp !== String(order.delivery_otp).trim()) {
        return NextResponse.json(
          { error: 'Incorrect Delivery OTP! Please ask the customer to check their Order Tracking page for the 4-digit OTP.' },
          { status: 400 }
        );
      }

      await query(
        `UPDATE orders
         SET order_status = 'delivered',
             delivery_verified = TRUE,
             delivered_at = COALESCE(delivered_at, NOW()),
             payment_status = CASE WHEN payment_method = 'cod' THEN 'paid' ELSE payment_status END
         WHERE id = ?`,
        [orderId]
      );

      await cacheDel('stats:admin');
      return NextResponse.json({
        success: true,
        message: `Delivery verified for ${order.order_number}! Order marked Delivered successfully.`,
      });
    }

    return NextResponse.json({ error: 'Unsupported action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
