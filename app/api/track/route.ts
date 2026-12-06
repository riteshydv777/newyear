import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderNumber = searchParams.get('orderNumber')?.trim();
    const contact = searchParams.get('contact')?.trim().toLowerCase();

    if (!orderNumber) {
      return NextResponse.json({ error: 'Please enter your Order Number (e.g. MYW-2027-8910)' }, { status: 400 });
    }

    const session = await getAuthSession();

    const rows = await query<any[]>(
      `SELECT
        o.id, o.order_number, o.user_id, o.customer_name, o.customer_email, o.customer_phone,
        o.city, o.state, o.postal_code, o.total_amount, o.payment_method, o.payment_status,
        o.order_status, o.delivery_otp, o.delivery_verified, o.delivery_notes,
        o.tracking_number, o.custom_wish, o.wish_tag,
        o.created_at, o.assigned_at, o.out_for_delivery_at, o.delivered_at,
        dp.name as delivery_partner_name,
        dp.phone as delivery_partner_phone,
        (SELECT JSON_ARRAYAGG(
          JSON_OBJECT(
            'product_name', oi.product_name,
            'quantity', oi.quantity,
            'price', oi.price,
            'image_url', oi.image_url
          )
        ) FROM order_items oi WHERE oi.order_id = o.id) as items
      FROM orders o
      LEFT JOIN users dp ON dp.id = o.delivery_partner_id
      WHERE o.order_number = ? OR o.tracking_number = ?
      LIMIT 1`,
      [orderNumber, orderNumber]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: `No order found matching "${orderNumber}".` }, { status: 404 });
    }

    const order = rows[0];

    // Privacy check: allow if logged in as owner/admin OR if contact email/phone matches
    const isOwner =
      session &&
      (session.role === 'admin' ||
        order.user_id === session.id ||
        order.customer_email.toLowerCase() === session.email.toLowerCase());

    const cleanOrderPhone = String(order.customer_phone || '').replace(/\D/g, '');
    const cleanInputContact = String(contact || '').replace(/\D/g, '');

    const contactMatches =
      Boolean(contact) &&
      (order.customer_email.toLowerCase() === contact ||
        (cleanInputContact.length >= 4 && cleanOrderPhone.endsWith(cleanInputContact)));

    if (!isOwner && !contactMatches) {
      return NextResponse.json(
        {
          error: 'Please enter the Email or Phone Number used when placing this order to view live tracking & Delivery OTP.',
          requireContact: true,
        },
        { status: 403 }
      );
    }

    order.items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items || [];

    return NextResponse.json({ success: true, order });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
