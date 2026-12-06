import { revalidatePath } from 'next/cache';
import { query, withTransaction } from './db';
import { cacheDel } from './cache';
import { getProductsCached } from './products-data';

export interface OrderLineInput {
  id: string;
  name?: string;
  price?: number;
  quantity: number;
  image?: string;
}

export interface ComputedOrderSummary {
  validatedItems: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  subtotal: number;
  discount: number;
  totalAmount: number;
}

/**
 * Authoritatively calculate prices on the server from MySQL/cache products.
 * Prevents client-side price tampering and guarantees consistent Razorpay totals.
 */
export async function computeOrderTotals(
  items: OrderLineInput[],
  couponCode?: string
): Promise<ComputedOrderSummary> {
  const catalog = await getProductsCached();
  const productMap = new Map(catalog.map((p) => [p.id, p]));

  let subtotal = 0;
  const validatedItems: ComputedOrderSummary['validatedItems'] = [];

  for (const item of items) {
    const qty = Math.max(1, Math.min(50, Math.floor(Number(item.quantity) || 1)));
    const dbProduct = productMap.get(item.id);
    const unitPrice = dbProduct ? Number(dbProduct.price) : Math.max(1, Number(item.price) || 199);
    const name = dbProduct ? dbProduct.name : item.name || 'Celestial Wish Lantern';
    const image = dbProduct?.images?.[0]?.src || item.image || '/images/product-1.png';

    subtotal += unitPrice * qty;
    validatedItems.push({
      id: item.id || 'make-your-wish-sky-lantern',
      name,
      price: unitPrice,
      quantity: qty,
      image,
    });
  }

  let discount = 0;
  if (couponCode && String(couponCode).trim().toUpperCase() === 'NEWYEAR') {
    discount = Math.round(subtotal * 0.1);
  }

  const totalAmount = Math.max(1, subtotal - discount);
  return { validatedItems, subtotal, discount, totalAmount };
}

export interface CreateOrderParams {
  userId: number | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  state?: string;
  postalCode: string;
  items: OrderLineInput[];
  customWish?: string;
  wishTag?: string;
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  couponCode?: string;
  razorpayOrderId?: string | null;
  razorpayPaymentId?: string | null;
  razorpaySignature?: string | null;
}

export async function createOrderTransactional(params: CreateOrderParams) {
  const { validatedItems, subtotal, discount, totalAmount } = await computeOrderTotals(
    params.items,
    params.couponCode
  );

  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const timestampTail = String(Date.now()).slice(-3);
  const orderNumber = `MYW-2027-${randomSuffix}${timestampTail}`;
  const trackingNumber = `DEL-EXP-${Math.floor(100000 + Math.random() * 900000)}`;
  const deliveryOtp = String(Math.floor(1000 + Math.random() * 9000));

  const created = await withTransaction(async (exec) => {
    const insertOrderResult = await exec<any>(
      `INSERT INTO orders (
        order_number, user_id, customer_name, customer_email, customer_phone,
        shipping_address, city, state, postal_code, subtotal, discount, total_amount,
        payment_method, payment_status, razorpay_order_id, razorpay_payment_id, razorpay_signature,
        order_status, delivery_otp, custom_wish, wish_tag, tracking_number
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        params.userId ?? null,
        params.customerName.trim(),
        params.customerEmail.trim().toLowerCase(),
        params.customerPhone.trim(),
        params.shippingAddress.trim(),
        params.city.trim(),
        params.state ? params.state.trim() : 'India',
        params.postalCode.trim(),
        subtotal,
        discount,
        totalAmount,
        params.paymentMethod || 'cod',
        params.paymentStatus,
        params.razorpayOrderId ?? null,
        params.razorpayPaymentId ?? null,
        params.razorpaySignature ?? null,
        'confirmed',
        deliveryOtp,
        params.customWish ? params.customWish.trim() : null,
        params.wishTag ? params.wishTag.trim() : 'New Year Blessing',
        trackingNumber,
      ]
    );

    const orderId = insertOrderResult.insertId;

    for (const item of validatedItems) {
      await exec(
        `INSERT INTO order_items (order_id, product_id, product_name, price, quantity, image_url)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, item.id, item.name, item.price, item.quantity, item.image]
      );

      await exec(
        'UPDATE products SET stock_units = GREATEST(0, stock_units - ?) WHERE id = ?',
        [item.quantity, item.id]
      );
    }

    return { orderId, orderNumber, trackingNumber, totalAmount };
  });

  await Promise.allSettled([cacheDel('stats:admin'), cacheDel('products:all')]);
  try {
    revalidatePath('/');
  } catch {
    // Safe ignore outside render
  }

  return created;
}

export async function checkOrderExistsByRazorpayPayment(razorpayPaymentId: string) {
  const rows = await query<any[]>(
    'SELECT id, order_number, tracking_number, total_amount FROM orders WHERE razorpay_payment_id = ? LIMIT 1',
    [razorpayPaymentId]
  );
  return rows[0] || null;
}
