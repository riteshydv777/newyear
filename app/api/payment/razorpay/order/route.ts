import { NextResponse } from 'next/server';
import { getRazorpayClient, getRazorpayConfig } from '@/lib/razorpay';
import { computeOrderTotals } from '@/lib/order-service';
import { rateLimit, getClientIp } from '@/lib/rate-limit';

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rl = await rateLimit(clientIp, 'razorpay_create_order', 15, 60);
    if (!rl.success) {
      return NextResponse.json(
        { error: 'Too many payment attempts. Please wait a minute and try again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { items, couponCode } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 });
    }

    const { keyId, isConfigured } = getRazorpayConfig();
    const client = getRazorpayClient();

    if (!isConfigured || !client) {
      return NextResponse.json(
        {
          success: false,
          configured: false,
          error:
            'Razorpay API keys are not configured yet in .env.local. Please add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET, or choose Cash on Delivery (COD).',
        },
        { status: 400 }
      );
    }

    const { totalAmount, subtotal, discount } = await computeOrderTotals(items, couponCode);
    const amountInPaise = Math.round(totalAmount * 100);
    const receipt = `myw_${Date.now()}_${Math.floor(100 + Math.random() * 900)}`;

    const rzpOrder = await client.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt,
      notes: {
        brand: 'MAKE YOUR WISH',
        subtotal: String(subtotal),
        discount: String(discount),
      },
    });

    return NextResponse.json({
      success: true,
      configured: true,
      keyId,
      razorpayOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      totalInr: totalAmount,
    });
  } catch (error: any) {
    console.error('Razorpay order creation error:', error);
    return NextResponse.json(
      { error: error?.error?.description || error.message || 'Failed to initialize Razorpay payment' },
      { status: 500 }
    );
  }
}
