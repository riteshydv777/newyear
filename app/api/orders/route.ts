import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';
import { rateLimit, getClientIp } from '@/lib/rate-limit';
import { createOrderTransactional } from '@/lib/order-service';

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: 'Please log in to view orders' }, { status: 401 });
    }

    let sql = `
      SELECT o.*,
        dp.name as delivery_partner_name,
        dp.phone as delivery_partner_phone,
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
      FROM orders o
      LEFT JOIN users dp ON dp.id = o.delivery_partner_id
    `;
    const params: any[] = [];

    if (session.role === 'delivery') {
      sql += ' WHERE o.delivery_partner_id = ? ORDER BY o.created_at DESC';
      params.push(session.id);
    } else if (session.role !== 'admin') {
      sql += ' WHERE o.user_id = ? OR o.customer_email = ? ORDER BY o.created_at DESC';
      params.push(session.id, session.email);
    } else {
      sql += ' ORDER BY o.created_at DESC LIMIT 200';
    }

    const rows = await query<any[]>(sql, params);

    const orders = rows.map((order) => ({
      ...order,
      // Never expose customer delivery OTP in rider queries
      delivery_otp: session.role === 'delivery' ? undefined : order.delivery_otp,
      items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items || [],
    }));

    return NextResponse.json({ success: true, orders });
  } catch (error: any) {
    console.error('Fetch orders error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rl = await rateLimit(clientIp, 'checkout_order', 15, 60);
    if (!rl.success) {
      return NextResponse.json(
        { error: 'Too many order requests. Please wait a moment before trying again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      city,
      state,
      postalCode,
      items,
      customWish,
      wishTag,
      paymentMethod = 'cod',
      couponCode,
    } = body;

    if (!customerName || !customerEmail || !customerPhone || !shippingAddress || !city || !postalCode) {
      return NextResponse.json({ error: 'Please fill in all shipping details.' }, { status: 400 });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 });
    }

    const session = await getAuthSession();

    const created = await createOrderTransactional({
      userId: session?.id || null,
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      city,
      state,
      postalCode,
      items,
      customWish,
      wishTag,
      paymentMethod,
      paymentStatus: 'pending',
      couponCode,
    });

    return NextResponse.json({
      success: true,
      orderId: created.orderId,
      orderNumber: created.orderNumber,
      totalAmount: created.totalAmount,
      trackingNumber: created.trackingNumber,
      message: 'Order placed successfully! May your wish rise high into the midnight sky.',
    });
  } catch (error: any) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: error.message || 'Failed to place order' }, { status: 500 });
  }
}
