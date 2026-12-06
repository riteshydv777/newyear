import Razorpay from 'razorpay';
import crypto from 'crypto';

declare global {
  // eslint-disable-next-line no-var
  var _razorpayClient: Razorpay | null | undefined;
}

export function getRazorpayConfig() {
  const keyId = (process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  const isConfigured = Boolean(keyId && keySecret && !keyId.includes('your_key'));
  return { keyId, keySecret, isConfigured };
}

export function getRazorpayClient(): Razorpay | null {
  const { keyId, keySecret, isConfigured } = getRazorpayConfig();
  if (!isConfigured) return null;

  if (!global._razorpayClient) {
    global._razorpayClient = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
  }
  return global._razorpayClient;
}

export function verifyRazorpaySignature(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string
): boolean {
  const { keySecret, isConfigured } = getRazorpayConfig();
  if (!isConfigured) return false;

  const expectedSignature = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(expectedSignature, 'utf8'),
    Buffer.from(razorpaySignature, 'utf8')
  );
}
