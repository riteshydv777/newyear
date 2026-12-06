'use client';

import {
  CheckCircle2,
  Sparkles,
  UserCheck,
  Truck,
  PackageCheck,
  Phone,
  KeyRound,
  Clock,
  XCircle,
} from 'lucide-react';

interface OrderTimelineProps {
  order: {
    order_status: string;
    payment_status?: string;
    payment_method?: string;
    delivery_otp?: string;
    delivery_verified?: boolean | number;
    delivery_partner_name?: string;
    delivery_partner_phone?: string;
    delivery_notes?: string;
    created_at?: string;
    assigned_at?: string;
    out_for_delivery_at?: string;
    delivered_at?: string;
  };
}

function formatTime(dt?: string) {
  if (!dt) return null;
  try {
    return new Date(dt).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return null;
  }
}

export function OrderTrackingTimeline({ order }: OrderTimelineProps) {
  if (order.order_status === 'cancelled') {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-4 flex items-center gap-3 text-xs text-red-800">
        <XCircle className="size-5 text-red-600 shrink-0" />
        <div>
          <p className="font-bold">Order Cancelled</p>
          <p className="text-red-700 mt-0.5">This order has been cancelled. Contact care@makeyourwish.com for help.</p>
        </div>
      </div>
    );
  }

  const statusRank: Record<string, number> = {
    confirmed: 1,
    inscribing_wish: 2,
    shipped: 3,
    out_for_delivery: 4,
    delivered: 5,
  };

  let currentStep = statusRank[order.order_status] || 1;
  if (currentStep < 3 && order.delivery_partner_name) {
    currentStep = 3;
  }

  const steps = [
    {
      step: 1,
      label: 'Order Confirmed',
      sub: formatTime(order.created_at) || 'Received',
      icon: CheckCircle2,
    },
    {
      step: 2,
      label: 'Wish Inscribed',
      sub: currentStep >= 2 ? 'Golden calligraphy ready' : 'In queue',
      icon: Sparkles,
    },
    {
      step: 3,
      label: 'Rider Assigned',
      sub: order.delivery_partner_name ? order.delivery_partner_name : currentStep >= 3 ? 'Dispatched' : 'Pending',
      icon: UserCheck,
    },
    {
      step: 4,
      label: 'Out for Delivery',
      sub: formatTime(order.out_for_delivery_at) || (currentStep >= 4 ? 'On the way!' : 'Waiting'),
      icon: Truck,
    },
    {
      step: 5,
      label: 'Delivered & Verified',
      sub: formatTime(order.delivered_at) || (currentStep >= 5 ? 'Completed' : 'OTP needed'),
      icon: PackageCheck,
    },
  ];

  return (
    <div className="space-y-4">
      {/* 5-Step Progress Bar */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-2">
          {steps.map((s) => {
            const Icon = s.icon;
            const done = currentStep >= s.step;
            const active = currentStep === s.step && order.order_status !== 'delivered';

            return (
              <div
                key={s.step}
                className={`flex sm:flex-col items-center sm:text-center gap-3 sm:gap-1.5 p-2 rounded-xl transition-colors ${
                  active ? 'bg-amber-100/80 border border-amber-300' : ''
                }`}
              >
                <div
                  className={`size-8 rounded-full flex items-center justify-center shrink-0 border ${
                    done
                      ? active
                        ? 'bg-amber-600 text-white border-amber-600 animate-pulse'
                        : 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-400 border-slate-300'
                  }`}
                >
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className={`text-xs font-bold leading-tight ${done ? 'text-slate-900' : 'text-slate-400'}`}>
                    {s.label}
                  </p>
                  <p className="text-[0.66rem] text-slate-500 truncate max-w-[140px] sm:mx-auto mt-0.5">
                    {s.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Assigned Rider & Customer Secret Delivery OTP Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Rider Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-500">Delivery Partner</p>
            {order.delivery_partner_name ? (
              <>
                <p className="text-sm font-bold text-slate-900 truncate mt-0.5">{order.delivery_partner_name}</p>
                {order.delivery_notes && (
                  <p className="text-[0.68rem] text-slate-500 truncate mt-0.5">{order.delivery_notes}</p>
                )}
              </>
            ) : (
              <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                <Clock className="size-3.5 text-amber-600" />
                <span>Admin assigning local delivery partner soon</span>
              </p>
            )}
          </div>
          {order.delivery_partner_phone && (
            <a
              href={`tel:${order.delivery_partner_phone}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100 shrink-0"
            >
              <Phone className="size-3.5" />
              <span>Call Rider</span>
            </a>
          )}
        </div>

        {/* Customer OTP / Verification Card */}
        {order.order_status === 'delivered' ? (
          <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 flex items-center gap-3">
            <CheckCircle2 className="size-6 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs font-bold text-emerald-900">Delivered & Customer Verified ✓</p>
              <p className="text-[0.68rem] text-emerald-700 mt-0.5">
                Handover verified via customer Delivery OTP{order.delivered_at ? ` on ${formatTime(order.delivered_at)}` : ''}.
              </p>
            </div>
          </div>
        ) : (
          order.delivery_otp && (
            <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[0.65rem] font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1">
                  <KeyRound className="size-3.5 text-amber-700" />
                  Secret Delivery OTP
                </p>
                <p className="text-[0.68rem] text-slate-600 mt-0.5">
                  Share this code with the rider ONLY after receiving your parcel.
                </p>
              </div>
              <span className="rounded-xl bg-white border-2 border-amber-400 px-3.5 py-1.5 font-mono text-lg font-extrabold tracking-widest text-amber-800 shadow-xs shrink-0">
                {order.delivery_otp}
              </span>
            </div>
          )
        )}
      </div>
    </div>
  );
}
