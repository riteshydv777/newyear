'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { Sparkles, CheckCircle2, Truck, Package, ArrowRight, ShieldCheck } from 'lucide-react';
import { formatPrice } from '@/lib/product';
import { OrderTrackingTimeline } from '@/components/orders/order-timeline';

export default function OrderSuccessPage() {
  const params = useParams();
  const id = params?.id as string;
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/orders/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.order) {
          setOrder(data.order);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <>
      <SiteHeader />
      <main className="bg-[#FAF9F5] text-slate-900 py-16 px-4 sm:px-6 lg:px-10 min-h-[85vh]">
        <div className="mx-auto max-w-3xl">
          {/* Success Banner */}
          <div className="text-center space-y-3 mb-10">
            <div className="inline-flex size-20 items-center justify-center rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 mb-2 shadow-sm animate-bounce">
              <CheckCircle2 className="size-10" />
            </div>
            <p className="text-xs tracking-[0.25em] text-amber-800 uppercase font-bold">Order Confirmed</p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900">
              Your Wish Is Prepared To Rise
            </h1>
            <p className="text-sm text-slate-600 max-w-lg mx-auto">
              Thank you for trusting MAKE YOUR WISH. Your celestial sky lantern is being prepared with your personal wish.
            </p>
          </div>

          {/* Golden Wish Card */}
          {order?.custom_wish && (
            <div className="mb-10 rounded-3xl border border-amber-300 bg-white p-8 text-center shadow-lg relative overflow-hidden">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 px-3.5 py-1 text-xs text-amber-900 font-bold mb-4">
                <Sparkles className="size-3.5 text-amber-700" />
                Your Inscribed 2027 Wish
              </span>

              <p className="font-serif text-xl sm:text-2xl text-slate-900 italic font-semibold leading-relaxed max-w-xl mx-auto py-2">
                &ldquo;{order.custom_wish}&rdquo;
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 border-t border-slate-100 pt-4">
                <span>Theme: <strong className="text-slate-800">{order.wish_tag || 'New Year Blessing'}</strong></span>
                <span>•</span>
                <span>Inscribed for: <strong className="text-slate-800">{order.customer_name}</strong></span>
                <span>•</span>
                <span>Release: <strong className="text-slate-800">1 January 2027 Midnight</strong></span>
              </div>
            </div>
          )}

          {/* Order Details Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 gap-4">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Order Reference</p>
                <p className="font-serif text-xl text-amber-700 font-bold">{order?.order_number || id}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Express Tracking Number</p>
                <p className="font-mono text-sm text-slate-900 font-bold">{order?.tracking_number || 'DEL-EXP-992144'}</p>
              </div>
            </div>

            {/* Delivery Timeline & OTP */}
            {order ? (
              <OrderTrackingTimeline order={order} />
            ) : (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex items-center gap-4">
                <Truck className="size-6 text-emerald-700 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-emerald-900">Guaranteed Pre-New Year Arrival</p>
                  <p className="text-emerald-700 mt-0.5">
                    Expected delivery by <strong>30th December 2026</strong>.
                  </p>
                </div>
              </div>
            )}

            {/* Customer & Shipping Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs border-b border-slate-100 pb-6">
              <div>
                <p className="text-slate-900 uppercase tracking-wider font-bold mb-2">Shipping Destination</p>
                <p className="font-bold text-slate-900 text-sm">{order?.customer_name}</p>
                <p className="text-slate-600 mt-1">{order?.shipping_address}</p>
                <p className="text-slate-600">{order?.city}, {order?.state} - {order?.postal_code}</p>
                <p className="text-slate-600 mt-1">Contact: {order?.customer_phone}</p>
              </div>

              <div>
                <p className="text-slate-900 uppercase tracking-wider font-bold mb-2">Payment Details</p>
                <p className="text-slate-600">Method: <span className="uppercase text-slate-900 font-bold">{order?.payment_method || 'UPI'}</span></p>
                <p className="text-slate-600 mt-1">Status: <span className="capitalize text-emerald-700 font-bold">{order?.payment_status || 'Paid'}</span></p>
                <p className="text-slate-600 mt-1">Total Paid: <span className="font-serif text-amber-700 font-bold text-base">{order ? formatPrice(order.total_amount) : ''}</span></p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <Link
                href="/orders"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 hover:bg-slate-100 transition-colors"
              >
                <Package className="size-4" />
                <span>View All My Orders & Wishes</span>
              </Link>

              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-amber-700 transition-colors shadow-md"
              >
                <span>Return to Store</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
