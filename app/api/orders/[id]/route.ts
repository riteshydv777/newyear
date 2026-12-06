import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';
import { cacheDel } from '@/lib/cache';

function buildOrderLookupClause(idOrNumber: string): { clause: string; value: string | number } {
  const isNumericId = /^\d+$/.test(idOrNumber.trim());
  return isNumericId
    ? { clause: 'id = ?', value: Number(idOrNumber.trim()) }
    : { clause: 'order_number = ?', value: idOrNumber.trim() };
}

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await getAuthSession();
    const lookup = buildOrderLookupClause(id);

    const orders = await query<any[]>(
      `SELECT o.*,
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
      WHERE o.${lookup.clause}`,
      [lookup.value]
    );

    if (orders.length === 0) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const order = orders[0];
    order.items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items || [];

    if (
      session &&
      session.role !== 'admin' &&
      order.user_id !== session.id &&
      order.customer_email !== session.email &&
      order.delivery_partner_id !== session.id
    ) {
      return NextResponse.json({ error: 'Unauthorized to view this order' }, { status: 403 });
    }

    if (session?.role === 'delivery') {
      delete order.delivery_otp;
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
    const lookup = buildOrderLookupClause(id);
    const body = await request.json();
    const {
      order_status = null,
      payment_status = null,
      tracking_number = null,
      delivery_partner_id = undefined,
      delivery_notes = null,
    } = body;

    const existingRows = await query<any[]>(
      `SELECT id, delivery_otp FROM orders WHERE ${lookup.clause}`,
      [lookup.value]
    );
    if (existingRows.length === 0) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    const current = existingRows[0];

    const otpToSet = current.delivery_otp || String(Math.floor(1000 + Math.random() * 9000));
    const isAssigningRider = delivery_partner_id !== undefined && delivery_partner_id !== null && delivery_partner_id !== '';
    const isUnassigningRider = delivery_partner_id === '' || delivery_partner_id === null;

    await query(
      `UPDATE orders SET
         order_status = COALESCE(?, order_status),
         payment_status = COALESCE(?, payment_status),
         tracking_number = COALESCE(?, tracking_number),
         delivery_notes = COALESCE(?, delivery_notes),
         delivery_otp = COALESCE(delivery_otp, ?),
         delivery_partner_id = CASE
           WHEN ? = 1 THEN ?
           WHEN ? = 1 THEN NULL
           ELSE delivery_partner_id
         END,
         assigned_at = CASE
           WHEN ? = 1 AND assigned_at IS NULL THEN NOW()
           ELSE assigned_at
         END,
         out_for_delivery_at = CASE
           WHEN ? = 'out_for_delivery' AND out_for_delivery_at IS NULL THEN NOW()
           ELSE out_for_delivery_at
         END,
         delivered_at = CASE
           WHEN ? = 'delivered' AND delivered_at IS NULL THEN NOW()
           ELSE delivered_at
         END,
         delivery_verified = CASE
           WHEN ? = 'delivered' THEN TRUE
           ELSE delivery_verified
         END
       WHERE id = ?`,
      [
        order_status,
        payment_status,
        tracking_number,
        delivery_notes,
        otpToSet,
        isAssigningRider ? 1 : 0,
        isAssigningRider ? Number(delivery_partner_id) : null,
        isUnassigningRider ? 1 : 0,
        isAssigningRider ? 1 : 0,
        order_status,
        order_status,
        order_status,
        current.id,
      ]
    );

    await cacheDel('stats:admin');

    return NextResponse.json({ success: true, message: 'Order updated successfully' });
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
    const lookup = buildOrderLookupClause(id);
    await query(`DELETE FROM orders WHERE ${lookup.clause}`, [lookup.value]);
    await cacheDel('stats:admin');

    return NextResponse.json({ success: true, message: 'Order deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
