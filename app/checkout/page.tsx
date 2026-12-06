'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { useRouter } from 'next/navigation';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { useCart } from '@/components/cart/cart-provider';
import { useAuth } from '@/components/auth/auth-provider';
import { formatPrice } from '@/lib/product';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  CreditCard,
  QrCode,
  Banknote,
  Building,
  CheckCircle2,
  ArrowRight,
  Flame,
  Lock,
} from 'lucide-react';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const WISH_THEMES = [
  'Hope & New Beginnings',
  'Love & Deep Connection',
  'Health & Healing',
  'Wealth & Prosperity',
  'Family Peace & Harmony',
  'Spiritual Awakening',
];

const QUICK_WISHES = [
  'May 2027 bring abundant health, peace and endless blessings to our home.',
  'Courage to chase our biggest ambitions and embrace new adventures.',
  'Forever together in love, laughter, and unbreakable support.',
  'May light replace every sorrow and guide our steps forward.',
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, customWish, setCustomWish, wishTag, setWishTag, clearCart } = useCart();
  const { user } = useAuth();

  // Form states
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Karnataka');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      if (!customerName) setCustomerName(user.name);
      if (!customerEmail) setCustomerEmail(user.email);
      if (user.phone && !customerPhone) setCustomerPhone(user.phone);
    }
  }, [user, customerName, customerEmail, customerPhone]);

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'NEWYEAR') {
      const disc = Math.round(subtotal * 0.1);
      setDiscount(disc);
      setCouponApplied(true);
      setError('');
    } else {
      setError('Invalid coupon code. Try NEWYEAR for 10% off.');
    }
  };

  const finalTotal = Math.max(0, subtotal - discount);

  const placeCodOrder = async () => {
    setStatusMessage('Confirming your Cash on Delivery order...');
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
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
        paymentMethod: 'cod',
        couponCode: couponApplied ? 'NEWYEAR' : undefined,
      }),
    });

    const data = await res.json();
    setLoading(false);
    setStatusMessage('');

    if (res.ok && data.success) {
      clearCart();
      router.push(`/order-success/${data.orderNumber || data.orderId}`);
    } else {
      setError(data.error || 'Failed to place order. Please try again.');
    }
  };

  const handleRazorpayPayment = async () => {
    setStatusMessage('Initializing Razorpay Secure Checkout...');

    const orderRes = await fetch('/api/payment/razorpay/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items,
        couponCode: couponApplied ? 'NEWYEAR' : undefined,
      }),
    });

    const orderData = await orderRes.json();

    if (!orderRes.ok || !orderData.success) {
      setLoading(false);
      setStatusMessage('');
      setError(orderData.error || 'Unable to start Razorpay checkout.');
      return;
    }

    if (typeof window === 'undefined' || !window.Razorpay) {
      setLoading(false);
      setStatusMessage('');
      setError('Razorpay SDK is still loading or blocked by browser. Please refresh or select Cash on Delivery.');
      return;
    }

    const options = {
      key: orderData.keyId,
      amount: orderData.amount,
      currency: orderData.currency || 'INR',
      name: 'MAKE YOUR WISH',
      description: 'Certified Sky Lanterns & Custom Gold Wish',
      order_id: orderData.razorpayOrderId,
      prefill: {
        name: customerName,
        email: customerEmail,
        contact: customerPhone,
      },
      notes: {
        city,
        wish_tag: wishTag,
      },
      theme: {
        color: '#D97706',
      },
      modal: {
        ondismiss: () => {
          setLoading(false);
          setStatusMessage('');
        },
      },
      handler: async (response: {
        razorpay_order_id: string;
        razorpay_payment_id: string;
        razorpay_signature: string;
      }) => {
        try {
          setStatusMessage('Verifying Razorpay payment & inscribing your wish...');
          const verifyRes = await fetch('/api/payment/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...response,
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
              couponCode: couponApplied ? 'NEWYEAR' : undefined,
            }),
          });

          const verifyData = await verifyRes.json();
          setLoading(false);
          setStatusMessage('');

          if (verifyRes.ok && verifyData.success) {
            clearCart();
            router.push(`/order-success/${verifyData.orderNumber || verifyData.orderId}`);
          } else {
            setError(verifyData.error || 'Payment verification failed.');
          }
        } catch {
          setLoading(false);
          setStatusMessage('');
          setError('Network error during payment verification.');
        }
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', (resp: any) => {
      setLoading(false);
      setStatusMessage('');
      setError(resp?.error?.description || 'Payment failed or cancelled. Please try again.');
    });
    rzp.open();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (items.length === 0) {
      setError('Your cart is empty. Please select a lantern first.');
      return;
    }

    if (!customerName || !customerEmail || !customerPhone || !shippingAddress || !city || !postalCode) {
      setError('Please fill in all required shipping details.');
      return;
    }

    setLoading(true);

    try {
      if (paymentMethod === 'cod') {
        await placeCodOrder();
      } else {
        await handleRazorpayPayment();
      }
    } catch {
      setLoading(false);
      setStatusMessage('');
      setError('Network error while placing order. Please check your connection.');
    }
  };

  if (items.length === 0) {
    return (
      <>
        <SiteHeader />
        <main className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-20 bg-[#FAF9F5] text-center text-slate-900">
          <div className="size-20 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 mb-6">
            <Sparkles className="size-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Your Celebration Bag Is Empty</h1>
          <p className="mt-2 text-sm text-slate-600 max-w-sm">
            Please select a celestial sky lantern from our collection to begin customizing your wish.
          </p>
          <Link
            href="/#shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-600 px-8 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-amber-700 transition-colors shadow-md"
          >
            <span>Explore Lanterns</span>
            <ArrowRight className="size-4" />
          </Link>
        </main>
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <SiteHeader />
      <main className="bg-[#FAF9F5] text-slate-900 py-8 sm:py-12 px-4 sm:px-6 lg:px-10 overflow-x-hidden">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center sm:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100/70 px-3.5 py-1 text-xs font-bold text-amber-900 mb-2">
              <Lock className="size-3.5 text-amber-700" />
              256-Bit Encrypted Razorpay & COD Checkout
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              Prepare Your New Year Celebration Order
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Guaranteed Express Air Delivery across India before 31st December.
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {statusMessage && (
            <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs font-semibold text-amber-900 flex items-center gap-2">
              <Sparkles className="size-4 text-amber-600 animate-spin shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12">
            {/* Left Column: Form & Wish Writer */}
            <div className="space-y-6 sm:space-y-8 lg:col-span-7">
              {/* Step 1: Inscribe Your Personal Wish */}
              <div className="rounded-3xl border border-amber-300 bg-white p-5 sm:p-8 relative shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-full bg-amber-600 text-white text-xs font-bold shrink-0">
                      1
                    </span>
                    <h2 className="text-lg sm:text-2xl font-bold text-slate-900">
                      Inscribe Your Personal Wish
                    </h2>
                  </div>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                    Free Calligraphy
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-slate-600 mb-4">
                  Your heartfelt wish will be hand-inscribed onto the ivory rice paper wing in golden calligraphy by our studio artisans before dispatch.
                </p>

                <div className="mb-4">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Select Wish Blessing Theme:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {WISH_THEMES.map((theme) => (
                      <button
                        key={theme}
                        type="button"
                        onClick={() => setWishTag(theme)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                          wishTag === theme
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Your Words For The Midnight Sky:
                    </label>
                    <span className="text-[0.7rem] text-slate-500">{customWish.length}/350</span>
                  </div>
                  <textarea
                    required
                    value={customWish}
                    onChange={(e) => setCustomWish(e.target.value)}
                    maxLength={350}
                    rows={3}
                    placeholder="e.g. May 2027 shower our home with peaceful hearts, vibrant health, and courage to achieve our dreams..."
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>

                <div className="space-y-1.5 mb-5">
                  <p className="text-[0.68rem] text-slate-500 uppercase tracking-widest font-bold">
                    Quick Suggestions:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_WISHES.map((qw, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCustomWish(qw)}
                        className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-1 text-[0.68rem] text-slate-700 hover:border-amber-400 hover:text-amber-800 text-left transition-colors truncate max-w-full"
                      >
                        &ldquo;{qw}&rdquo;
                      </button>
                    ))}
                  </div>
                </div>

                {customWish && (
                  <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-4 shadow-sm">
                    <p className="text-[0.65rem] tracking-[0.2em] text-amber-800 uppercase font-bold mb-1.5 flex items-center gap-1.5">
                      <Sparkles className="size-3 text-amber-600" />
                      Live Inscription Preview on Lantern Wing:
                    </p>
                    <p className="font-serif text-base text-slate-900 italic font-semibold leading-relaxed">
                      &ldquo;{customWish}&rdquo;
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-2 border-t border-amber-200/60">
                      <span>Theme: <strong>{wishTag}</strong></span>
                      <span>Release: <strong>1 Jan 2027 Midnight</strong></span>
                    </div>
                  </div>
                )}
              </div>

              {/* Step 2: Delivery & Shipping Address */}
              <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 shadow-sm">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <span className="flex size-7 items-center justify-center rounded-full bg-amber-600 text-white text-xs font-bold shrink-0">
                    2
                  </span>
                  <h2 className="text-lg sm:text-2xl font-bold text-slate-900">Delivery Address</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Recipient Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="e.g. 560038"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Street Address, Flat / House No, Landmark *
                  </label>
                  <textarea
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    rows={2}
                    placeholder="House / Apartment, Street, Locality"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Mumbai, Bengaluru, Delhi"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="e.g. Maharashtra, Karnataka"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Payment Method (Razorpay + COD) */}
              <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 space-y-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-full bg-amber-600 text-white text-xs font-bold shrink-0">
                      3
                    </span>
                    <h2 className="text-lg sm:text-2xl font-bold text-slate-900">Payment Method</h2>
                  </div>
                  <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[0.7rem] font-bold text-blue-800">
                    Powered by Razorpay
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-amber-500 bg-amber-50/70 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="accent-amber-600"
                    />
                    <QrCode className="size-5 text-amber-700 shrink-0" />
                    <div>
                      <p className="font-bold text-xs text-slate-900">UPI / QR (Razorpay)</p>
                      <p className="text-[0.68rem] text-slate-500">GPay, PhonePe, Paytm UPI</p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-amber-500 bg-amber-50/70 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-amber-600"
                    />
                    <CreditCard className="size-5 text-amber-700 shrink-0" />
                    <div>
                      <p className="font-bold text-xs text-slate-900">Credit / Debit Card</p>
                      <p className="text-[0.68rem] text-slate-500">Visa, Mastercard, RuPay</p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition-all ${
                      paymentMethod === 'netbanking'
                        ? 'border-amber-500 bg-amber-50/70 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="netbanking"
                      checked={paymentMethod === 'netbanking'}
                      onChange={() => setPaymentMethod('netbanking')}
                      className="accent-amber-600"
                    />
                    <Building className="size-5 text-amber-700 shrink-0" />
                    <div>
                      <p className="font-bold text-xs text-slate-900">NetBanking & Wallets</p>
                      <p className="text-[0.68rem] text-slate-500">All Indian Banks via Razorpay</p>
                    </div>
                  </label>

                  <label
                    className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-emerald-500 bg-emerald-50/60 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-emerald-600"
                    />
                    <Banknote className="size-5 text-emerald-700 shrink-0" />
                    <div>
                      <p className="font-bold text-xs text-slate-900">Cash on Delivery (COD)</p>
                      <p className="text-[0.68rem] text-slate-500">Pay cash/UPI on doorstep</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary & Placement */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 lg:sticky lg:top-24 shadow-lg">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                  Order Summary
                </h3>

                <div className="space-y-4 max-h-60 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 items-center">
                      <div className="relative size-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                        <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                        <p className="text-[0.7rem] text-slate-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-xs font-bold text-amber-700">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Coupon Code */}
                <div className="pt-2 border-t border-slate-100">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon (try NEWYEAR)"
                      className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs uppercase text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="rounded-xl border border-slate-300 bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-200"
                    >
                      Apply
                    </button>
                  </div>
                  {couponApplied && (
                    <p className="mt-1.5 text-xs text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="size-3.5" />
                      NEWYEAR applied (10% festive discount)!
                    </p>
                  )}
                </div>

                {/* Subtotals & Total */}
                <div className="border-t border-slate-100 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>Festive Discount (10%)</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Priority Express Air Courier</span>
                    <span>FREE</span>
                  </div>

                  <div className="flex justify-between text-slate-600">
                    <span>Artisan Calligraphy Inscription</span>
                    <span className="text-amber-700 font-bold">FREE</span>
                  </div>

                  <div className="border-t border-slate-200 pt-3 flex justify-between items-baseline">
                    <span className="text-base font-bold text-slate-900">Total Payable</span>
                    <span className="text-3xl font-extrabold text-amber-700">
                      {formatPrice(finalTotal)}
                    </span>
                  </div>
                </div>

                {/* Submit Order Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 py-4 px-6 text-xs font-bold tracking-widest text-white uppercase shadow-xl shadow-amber-500/25 hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-50"
                >
                  <Flame className="size-4 fill-white" />
                  <span>
                    {loading
                      ? 'Processing...'
                      : paymentMethod === 'cod'
                      ? `CONFIRM COD ORDER (${formatPrice(finalTotal)})`
                      : `PAY ${formatPrice(finalTotal)} WITH RAZORPAY`}
                  </span>
                </button>

                <div className="space-y-2 pt-2 border-t border-slate-100 text-[0.7rem] text-slate-500">
                  <div className="flex items-center gap-2">
                    <Truck className="size-3.5 text-amber-600 shrink-0" />
                    <span>Guaranteed delivery before Dec 31 across India.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-3.5 text-emerald-600 shrink-0" />
                    <span>100% Free transit damage replacement insurance.</span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
