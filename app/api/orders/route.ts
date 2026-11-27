import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';
import { cacheDel } from '@/lib/cache';
import { rateLimit, getClientIp } from '@/lib/rate-limit';

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session) {
      return NextResponse.json({ error: 'Please log in to view orders' }, { status: 401 });
    }

    let sql = `
      SELECT o.*, 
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
    `;
    const params: any[] = [];

    if (session.role !== 'admin') {
      sql += ' WHERE o.user_id = ? OR o.customer_email = ? ORDER BY o.created_at DESC';
      params.push(session.id, session.email);
    } else {
      sql += ' ORDER BY o.created_at DESC';
    }

    const rows = await query<any[]>(sql, params);

    const orders = rows.map((order) => ({
      ...order,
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
    // Flash Sale Protection: Rate limit checkout to 12 attempts per minute per IP
    const clientIp = getClientIp(request);
    const rl = await rateLimit(clientIp, 'checkout_order', 12, 60);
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
    const userId = session?.id || null;

    // Calculate subtotal
    let subtotal = 0;
    for (const item of items) {
      const qty = Math.max(1, Number(item.quantity) || 1);
      const price = Number(item.price) || 0;
      subtotal += price * qty;
    }

    // Apply discount if coupon used
    let discount = 0;
    if (couponCode && String(couponCode).toUpperCase() === 'NEWYEAR') {
      discount = Math.round(subtotal * 0.1); // 10% off
    }
    const totalAmount = Math.max(0, subtotal - discount);

    // Generate Order Number
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `MYW-2027-${randomSuffix}`;
    const trackingNumber = `DEL-EXP-${Math.floor(100000 + Math.random() * 900000)}`;

    const paymentStatus = paymentMethod === 'cod' ? 'pending' : 'paid';

    const insertOrderResult = await query<any>(
      `INSERT INTO orders (
        order_number, user_id, customer_name, customer_email, customer_phone,
        shipping_address, city, state, postal_code, subtotal, discount, total_amount,
        payment_method, payment_status, order_status, custom_wish, wish_tag, tracking_number
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        userId,
        customerName.trim(),
        customerEmail.trim().toLowerCase(),
        customerPhone.trim(),
        shippingAddress.trim(),
        city.trim(),
        state ? state.trim() : 'India',
        postalCode.trim(),
        subtotal,
        discount,
        totalAmount,
        paymentMethod,
        paymentStatus,
        'confirmed',
        customWish ? customWish.trim() : null,
        wishTag ? wishTag.trim() : 'New Year Blessing',
        trackingNumber,
      ]
    );

    const orderId = insertOrderResult.insertId;

    // Insert items and decrease stock
    for (const item of items) {
      const qty = Math.max(1, Number(item.quantity) || 1);
      await query(
        `INSERT INTO order_items (order_id, product_id, product_name, price, quantity, image_url)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, item.id || 'lantern', item.name, item.price, qty, item.image || '/images/product-1.png']
      );

      // Decrement stock in MySQL
      if (item.id) {
        await query(
          'UPDATE products SET stock_units = GREATEST(0, stock_units - ?) WHERE id = ?',
          [qty, item.id]
        );
      }
    }

    // Invalidate caches asynchronously so admin dashboard and product stock reflect new order
    await Promise.allSettled([
      cacheDel('stats:admin'),
      cacheDel('products:all'),
    ]);

    return NextResponse.json({
      success: true,
      orderId,
      orderNumber,
      totalAmount,
      trackingNumber,
      message: 'Order placed successfully! May your wish rise high into the midnight sky.',
    });
  } catch (error: any) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: error.message || 'Failed to place order' }, { status: 500 });
  }
}
