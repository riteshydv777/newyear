import { NextResponse } from 'next/server';
import { verifyRazorpaySignature } from '@/lib/razorpay';
import { getAuthSession } from '@/lib/auth';
import {
  checkOrderExistsByRazorpayPayment,
  createOrderTransactional,
} from '@/lib/order-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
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
      paymentMethod = 'upi',
      couponCode,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: 'Missing Razorpay payment verification details.' }, { status: 400 });
    }

    // Verify cryptographic HMAC-SHA256 signature from Razorpay
    const isValid = verifyRazorpaySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!isValid) {
      return NextResponse.json(
        { error: 'Payment signature verification failed. Please contact support if amount was debited.' },
        { status: 400 }
      );
    }

    // Idempotency guard: avoid creating duplicate orders if verify is retried
    const existing = await checkOrderExistsByRazorpayPayment(razorpay_payment_id);
    if (existing) {
      return NextResponse.json({
        success: true,
        orderId: existing.id,
        orderNumber: existing.order_number,
        trackingNumber: existing.tracking_number,
        totalAmount: existing.total_amount,
      });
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
      paymentMethod: `razorpay_${paymentMethod}`,
      paymentStatus: 'paid',
      couponCode,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
    });

    return NextResponse.json({
      success: true,
      orderId: created.orderId,
      orderNumber: created.orderNumber,
      trackingNumber: created.trackingNumber,
      totalAmount: created.totalAmount,
      message: 'Payment verified & order confirmed! Your wish will be inscribed shortly.',
    });
  } catch (error: any) {
    console.error('Razorpay verify error:', error);
    return NextResponse.json(
      { error: error.message || 'Payment verification failed' },
      { status: 500 }
    );
  }
}
