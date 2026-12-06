'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { useAuth } from '@/components/auth/auth-provider';
import { formatPrice } from '@/lib/product';
import { OrderTrackingTimeline } from '@/components/orders/order-timeline';
import {
  Sparkles,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export default function MyOrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    fetch('/api/orders')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.orders) {
          setOrders(data.orders);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [user, authLoading]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'inscribing_wish':
        return (
          <span className="rounded-full bg-amber-100 border border-amber-300 px-3 py-1 text-xs text-amber-900 font-bold inline-flex items-center gap-1.5">
            <Sparkles className="size-3" />
            Inscribing Wish on Lantern
          </span>
        );
      case 'shipped':
        return (
          <span className="rounded-full bg-blue-100 border border-blue-300 px-3 py-1 text-xs text-blue-900 font-bold inline-flex items-center gap-1.5">
            <Truck className="size-3" />
            Dispatched / Rider Assigned
          </span>
        );
      case 'out_for_delivery':
        return (
          <span className="rounded-full bg-amber-100 border border-amber-400 px-3 py-1 text-xs text-amber-950 font-bold inline-flex items-center gap-1.5 animate-pulse">
            <Truck className="size-3 text-amber-700" />
            Out For Delivery Today
          </span>
        );
      case 'delivered':
        return (
          <span className="rounded-full bg-emerald-100 border border-emerald-300 px-3 py-1 text-xs text-emerald-900 font-bold inline-flex items-center gap-1.5">
            <CheckCircle2 className="size-3" />
            Delivered Safely
          </span>
        );
      default:
        return (
          <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs text-amber-800 font-bold inline-flex items-center gap-1.5">
            <Clock className="size-3" />
            Order Confirmed
          </span>
        );
    }
  };

  return (
    <>
      <SiteHeader />
      <main className="bg-[#FAF9F5] text-slate-900 py-16 px-4 sm:px-6 lg:px-10 min-h-[85vh]">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <span className="text-xs tracking-[0.25em] text-amber-800 uppercase font-bold">Your Celebration Log</span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
                My Sky Lantern Orders & Wishes
              </h1>
            </div>
            {user && (
              <p className="text-xs text-slate-600">
                Logged in as <strong className="text-slate-900">{user.name}</strong> ({user.email})
              </p>
            )}
          </div>

          {!user && !authLoading && (
            <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-serif text-base font-bold text-amber-900">Sign in to view your past lantern reservations</p>
                <p className="text-xs text-slate-600 mt-1">
                  Keep your written wishes, invoices, and shipment tracking links in one place.
                </p>
              </div>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-amber-700 transition-colors shrink-0 shadow-md"
              >
                <span>Sign In</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          )}

          {loading ? (
            <div className="text-center py-20 text-slate-500 space-y-3">
              <div className="size-10 border-2 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs">Loading your lantern reservations...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center space-y-4 shadow-sm">
              <div className="size-16 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700 mx-auto">
                <Package className="size-7" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-slate-900">No Orders Found Yet</h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                You haven&apos;t reserved your New Year sky lantern yet. Choose a celestial lantern and write your wish before stock ends!
              </p>
              <Link
                href="/#shop"
                className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-amber-700 transition-colors mt-2 shadow-md"
              >
                <span>Shop Celestial Lanterns</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-md"
                >
                  {/* Order Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 gap-3">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-xl font-bold text-slate-900">{order.order_number}</span>
                        {getStatusBadge(order.order_status)}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Placed on {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} • {order.customer_name}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-slate-500">Total Amount</p>
                      <p className="font-serif text-2xl font-bold text-amber-700">{formatPrice(order.total_amount)}</p>
                    </div>
                  </div>

                  {/* Written Wish Card */}
                  {order.custom_wish && (
                    <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-5">
                      <div className="flex items-center justify-between text-xs text-amber-900 uppercase tracking-wider mb-2 font-bold">
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="size-3.5 text-amber-600" />
                          Inscribed Wish:
                        </span>
                        <span className="text-[0.7rem] text-slate-500 font-normal">Theme: {order.wish_tag || 'New Year Blessing'}</span>
                      </div>
                      <p className="font-serif text-base sm:text-lg text-slate-900 italic font-semibold leading-relaxed">
                        &ldquo;{order.custom_wish}&rdquo;
                      </p>
                    </div>
                  )}

                  {/* Items in order */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-700">Lanterns in Order:</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {order.items &&
                        order.items.map((item: any, idx: number) => (
                          <div key={idx} className="flex items-center gap-3 bg-slate-50 rounded-xl p-3 border border-slate-200">
                            <div className="size-12 rounded-lg bg-white overflow-hidden relative border border-slate-200 shrink-0">
                              <img src={item.image_url || '/images/product-1.png'} alt="" className="object-cover w-full h-full" />
                            </div>
                            <div className="min-w-0 text-xs">
                              <p className="font-bold text-slate-900 truncate">{item.product_name}</p>
                              <p className="text-slate-500">Qty: {item.quantity} • {formatPrice(item.price)}</p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Live 5-Step Tracking & Secret Delivery OTP */}
                  <OrderTrackingTimeline order={order} />

                  {/* Bottom tracking details */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <div>
                      <span>Delivery to: <strong>{order.city}, {order.state}</strong></span>
                      {order.tracking_number && (
                        <span className="ml-3 font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-800 font-bold">
                          Track ID: {order.tracking_number}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <Link
                        href={`/track?order=${encodeURIComponent(order.order_number)}`}
                        className="text-blue-700 hover:underline inline-flex items-center gap-1 font-bold"
                      >
                        <span>Live Tracking Page</span>
                        <ExternalLink className="size-3.5" />
                      </Link>
                      <Link
                        href={`/order-success/${order.order_number || order.id}`}
                        className="text-amber-700 hover:underline inline-flex items-center gap-1 font-bold"
                      >
                        <span>Confirmation Slip</span>
                        <ExternalLink className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
