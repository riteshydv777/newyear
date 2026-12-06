'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { OrderTrackingTimeline } from '@/components/orders/order-timeline';
import { formatPrice } from '@/lib/product';
import { Search, Package, Sparkles, Truck, AlertCircle, ArrowRight } from 'lucide-react';

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialOrder = searchParams.get('order') || '';

  const [orderNumber, setOrderNumber] = useState(initialOrder);
  const [contact, setContact] = useState('');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [requireContact, setRequireContact] = useState(false);

  const performLookup = async (ordNo: string, cont: string) => {
    if (!ordNo.trim()) return;
    setLoading(true);
    setError('');
    try {
      const qs = new URLSearchParams({ orderNumber: ordNo.trim() });
      if (cont.trim()) qs.set('contact', cont.trim());
      const res = await fetch(`/api/track?${qs.toString()}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setOrder(data.order);
        setRequireContact(false);
      } else {
        setOrder(null);
        setRequireContact(Boolean(data.requireContact));
        setError(data.error || 'Could not locate order.');
      }
    } catch {
      setError('Network error checking tracking status.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrder) {
      performLookup(initialOrder, '');
    }
  }, [initialOrder]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLookup(orderNumber, contact);
  };

  return (
    <main className="bg-[#FAF9F5] text-slate-900 py-12 px-4 sm:px-6 lg:px-10 min-h-[82vh]">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100/70 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-3">
            <Truck className="size-3.5 text-amber-700" />
            Real-Time Order & Wish Tracking
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Track Where Your Sky Lantern Has Reached
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            Enter your Order Number (e.g. <code className="bg-amber-100 px-1.5 py-0.5 rounded font-bold">MYW-2027-8910</code>) to see live status, rider contact details, and your 4-digit Delivery OTP.
          </p>
        </div>

        {/* Lookup Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-md space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Order Number *
              </label>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="e.g. MYW-2027-8910"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Email or Phone (Last 4+ digits) {requireContact ? '*' : '(Optional if signed in)'}
              </label>
              <input
                type="text"
                required={requireContact}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="e.g. user@example.com or 6789"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-500">
              Logged in customers can also view all orders in{' '}
              <Link href="/orders" className="text-amber-700 font-bold hover:underline">
                My Orders →
              </Link>
            </p>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600 to-orange-500 px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:brightness-110 transition-all"
            >
              <span>{loading ? 'Searching...' : 'Track Order Live'}</span>
              <ArrowRight className="size-4" />
            </button>
          </div>
        </form>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-red-700 flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Tracking Result */}
        {order && (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Order Reference</p>
                <h2 className="text-2xl font-extrabold text-amber-700">{order.order_number}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Recipient: <strong className="text-slate-900">{order.customer_name}</strong> • {order.city}, {order.state}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-xs text-slate-500">Total ({order.payment_method?.toUpperCase()} • {order.payment_status?.toUpperCase()})</p>
                <p className="text-2xl font-extrabold text-slate-900">{formatPrice(order.total_amount)}</p>
              </div>
            </div>

            <OrderTrackingTimeline order={order} />

            {order.custom_wish && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5 mb-1">
                  <Sparkles className="size-3.5 text-amber-600" />
                  Your Inscribed Wish ({order.wish_tag || 'Blessing'})
                </p>
                <p className="font-serif text-base italic text-slate-900 font-semibold">
                  &ldquo;{order.custom_wish}&rdquo;
                </p>
              </div>
            )}

            {Array.isArray(order.items) && order.items.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Package className="size-3.5 text-amber-600" />
                  Items Included
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {order.items.map((item: any, idx: number) => (
                    <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs flex justify-between">
                      <span className="font-bold text-slate-800">{item.quantity} × {item.product_name}</span>
                      <span className="font-bold text-amber-700">{formatPrice(item.price)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default function TrackOrderPage() {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<div className="min-h-[60vh] bg-[#FAF9F5]" />}>
        <TrackOrderContent />
      </Suspense>
      <SiteFooter />
    </>
  );
}
