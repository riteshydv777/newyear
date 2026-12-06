'use client';

import { useState, useEffect, useCallback } from 'react';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { useAuth } from '@/components/auth/auth-provider';
import { formatPrice } from '@/lib/product';
import {
  Truck,
  Phone,
  MapPin,
  CheckCircle2,
  KeyRound,
  RefreshCw,
  LogOut,
  Package,
  Banknote,
  Navigation,
  Clock,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';

type RiderTab = 'active' | 'out_for_delivery' | 'completed';

export default function DeliveryPartnerPortalPage() {
  const { user, login, logout, loading: authLoading } = useAuth();

  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard state
  const [tasks, setTasks] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<RiderTab>('active');
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [otpInputs, setOtpInputs] = useState<Record<number, string>>({});
  const [busyOrderId, setBusyOrderId] = useState<number | null>(null);
  const [toast, setToast] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoadingTasks(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/delivery/orders');
      const data = await res.json();
      if (res.ok && data.success) {
        setTasks(data.tasks || []);
      } else {
        setErrorMsg(data.error || 'Failed to load assigned deliveries');
      }
    } catch {
      setErrorMsg('Network error loading deliveries');
    } finally {
      setLoadingTasks(false);
    }
  }, []);

  useEffect(() => {
    if (user && (user.role === 'delivery' || user.role === 'admin')) {
      fetchTasks();
    }
  }, [user, fetchTasks]);

  const handleRiderLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    const res = await login(email, password);
    setLoginLoading(false);

    if (res.success && (res.user?.role === 'delivery' || res.user?.role === 'admin')) {
      fetchTasks();
    } else if (res.success) {
      setLoginError('This account is a Customer account. Please use the Delivery Partner email & password provided by Admin.');
    } else {
      setLoginError(res.error || 'Invalid email or password.');
    }
  };

  const handleAction = async (orderId: number, action: 'start_delivery' | 'verify_delivery') => {
    setBusyOrderId(orderId);
    setErrorMsg('');
    setToast('');

    try {
      const res = await fetch('/api/delivery/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          action,
          otp: action === 'verify_delivery' ? otpInputs[orderId] || '' : undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setToast(data.message);
        setOtpInputs((prev) => ({ ...prev, [orderId]: '' }));
        await fetchTasks();
      } else {
        setErrorMsg(data.error || 'Action failed');
      }
    } catch {
      setErrorMsg('Network error updating delivery');
    } finally {
      setBusyOrderId(null);
    }
  };

  if (authLoading) {
    return (
      <>
        <SiteHeader />
        <main className="min-h-[75vh] flex items-center justify-center bg-[#FAF9F5]">
          <RefreshCw className="size-8 animate-spin text-amber-600" />
        </main>
        <SiteFooter />
      </>
    );
  }

  // Login screen for Delivery Partners
  if (!user || (user.role !== 'delivery' && user.role !== 'admin')) {
    return (
      <>
        <SiteHeader />
        <main className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-[#FAF9F5] text-slate-900">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xl">
            <div className="text-center mb-6">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-blue-100 border border-blue-200 text-blue-700 mb-3">
                <Truck className="size-7" />
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Delivery Partner Login</h1>
              <p className="mt-2 text-xs text-slate-500">
                Sign in with the email & password provided by your Administrator to view delivery locations and verify customer OTPs.
              </p>
            </div>

            {user && user.role === 'user' && (
              <div className="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900 space-y-1.5">
                <p>
                  Logged in as customer <strong>{user.email}</strong>.
                </p>
                <button type="button" onClick={logout} className="font-bold text-amber-800 underline">
                  Log out & switch to Delivery Partner →
                </button>
              </div>
            )}

            {loginError && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
                {loginError}
              </div>
            )}

            <form onSubmit={handleRiderLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Rider Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rider@makeyourwish.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter rider password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-xs text-blue-900 space-y-1">
                <p className="font-bold">Default Test Rider Account:</p>
                <p>Email: <code className="bg-blue-100 px-1 rounded font-bold">rider@makeyourwish.com</code></p>
                <p>Password: <code className="bg-blue-100 px-1 rounded font-bold">rider123</code></p>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 px-4 text-xs font-bold tracking-wider text-white uppercase hover:brightness-110 transition-all shadow-md"
              >
                {loginLoading ? 'Signing In...' : 'Open Delivery Dashboard'}
              </button>
            </form>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  // Categorized tasks
  const activeTasks = tasks.filter(
    (t) => t.order_status !== 'delivered' && t.order_status !== 'cancelled'
  );
  const outForDeliveryTasks = tasks.filter((t) => t.order_status === 'out_for_delivery');
  const completedTasks = tasks.filter((t) => t.order_status === 'delivered');
  const codPendingAmount = activeTasks
    .filter((t) => t.payment_method === 'cod' && t.payment_status !== 'paid')
    .reduce((sum, t) => sum + Number(t.total_amount || 0), 0);

  const visibleTasks =
    activeTab === 'active'
      ? activeTasks
      : activeTab === 'out_for_delivery'
      ? outForDeliveryTasks
      : completedTasks;

  return (
    <>
      <SiteHeader />
      <main className="bg-[#FAF9F5] text-slate-900 py-8 px-4 sm:px-6 lg:px-10 min-h-screen overflow-x-hidden">
        <div className="mx-auto max-w-5xl space-y-6">
          {/* Top Rider Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-blue-600 px-3 py-0.5 text-[0.68rem] font-bold text-white uppercase">
                  Delivery Partner
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {user.name}
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Signed in: {user.email} • Manage assigned deliveries & verify customer OTPs.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={fetchTasks}
                disabled={loadingTasks}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-blue-500 shadow-xs"
              >
                <RefreshCw className={`size-3.5 ${loadingTasks ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
              <button
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-100"
              >
                <LogOut className="size-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Alerts */}
          {toast && (
            <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0" />
              <span>{toast}</span>
            </div>
          )}
          {errorMsg && (
            <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-700 flex items-center gap-2">
              <AlertCircle className="size-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Rider KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <p className="text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">Pending Tasks</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-amber-700 mt-1">{activeTasks.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <p className="text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">Out For Delivery</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-blue-700 mt-1">{outForDeliveryTasks.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <p className="text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">Verified Delivered</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700 mt-1">{completedTasks.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <p className="text-[0.68rem] font-bold uppercase tracking-wider text-slate-500">COD To Collect</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">{formatPrice(codPendingAmount)}</p>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveTab('active')}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap ${
                activeTab === 'active'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white border border-slate-300 text-slate-700'
              }`}
            >
              Active Tasks ({activeTasks.length})
            </button>
            <button
              onClick={() => setActiveTab('out_for_delivery')}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap ${
                activeTab === 'out_for_delivery'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white border border-slate-300 text-slate-700'
              }`}
            >
              Out For Delivery ({outForDeliveryTasks.length})
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap ${
                activeTab === 'completed'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white border border-slate-300 text-slate-700'
              }`}
            >
              Completed ({completedTasks.length})
            </button>
          </div>

          {/* Delivery Task Cards */}
          {visibleTasks.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center space-y-2 shadow-xs">
              <Package className="size-10 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-800">No deliveries in this section</p>
              <p className="text-xs text-slate-500">
                When Admin assigns an order to you, it will appear here with full customer address & navigation.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {visibleTasks.map((task) => {
                const isCod = task.payment_method === 'cod' && task.payment_status !== 'paid';
                const mapsQuery = encodeURIComponent(
                  `${task.shipping_address}, ${task.city}, ${task.state} ${task.postal_code}`
                );
                const isDelivered = task.order_status === 'delivered';
                const isOut = task.order_status === 'out_for_delivery';

                return (
                  <div
                    key={task.id}
                    className={`rounded-3xl border bg-white p-5 sm:p-7 space-y-5 shadow-sm ${
                      isOut ? 'border-blue-400 ring-2 ring-blue-100' : 'border-slate-200'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-base sm:text-lg font-extrabold text-slate-900">
                            {task.order_number}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[0.68rem] font-bold uppercase ${
                              isDelivered
                                ? 'bg-emerald-100 text-emerald-800'
                                : isOut
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-900'
                            }`}
                          >
                            {task.order_status?.replace(/_/g, ' ')}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          Assigned: {task.assigned_at ? new Date(task.assigned_at).toLocaleString('en-IN') : 'Recently'}
                        </p>
                      </div>

                      {/* Payment / Cash to collect */}
                      <div
                        className={`rounded-2xl px-4 py-2 text-right border ${
                          isCod
                            ? 'bg-amber-50 border-amber-300 text-amber-900'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        }`}
                      >
                        <p className="text-[0.65rem] font-bold uppercase">
                          {isCod ? 'Collect Cash (COD)' : 'Prepaid Online'}
                        </p>
                        <p className="text-lg font-extrabold">
                          {isCod ? formatPrice(task.total_amount) : '₹0 (PAID)'}
                        </p>
                      </div>
                    </div>

                    {/* Customer Location & Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                      <div className="space-y-1.5">
                        <p className="font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                          <MapPin className="size-3.5 text-red-500" />
                          Drop Location
                        </p>
                        <p className="text-sm font-bold text-slate-900">{task.customer_name}</p>
                        <p className="text-slate-700 leading-relaxed">{task.shipping_address}</p>
                        <p className="font-semibold text-slate-800">
                          {task.city}, {task.state} — {task.postal_code}
                        </p>
                        {task.delivery_notes && (
                          <p className="mt-2 rounded-lg bg-amber-100/70 border border-amber-200 px-2.5 py-1.5 text-amber-900 font-medium">
                            Note from Admin: {task.delivery_notes}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col justify-between gap-3">
                        <div className="space-y-1">
                          <p className="font-bold uppercase tracking-wider text-slate-500">Package Items</p>
                          {Array.isArray(task.items) &&
                            task.items.map((item: any, idx: number) => (
                              <p key={idx} className="text-slate-800 font-medium">
                                • {item.quantity} × {item.product_name}
                              </p>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2">
                          <a
                            href={`tel:${task.customer_phone}`}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-blue-500 hover:text-blue-700 shadow-xs"
                          >
                            <Phone className="size-3.5" />
                            <span>Call {task.customer_phone}</span>
                          </a>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700 shadow-xs"
                          >
                            <Navigation className="size-3.5" />
                            <span>Google Maps</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Action Area */}
                    {isDelivered ? (
                      <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 flex items-center gap-3 text-xs text-emerald-900">
                        <ShieldCheck className="size-5 text-emerald-600 shrink-0" />
                        <span>
                          <strong>Customer Verified & Delivered!</strong>{' '}
                          {task.delivered_at && `Completed on ${new Date(task.delivered_at).toLocaleString('en-IN')}.`}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-100">
                        {!isOut && (
                          <button
                            type="button"
                            disabled={busyOrderId === task.id}
                            onClick={() => handleAction(task.id, 'start_delivery')}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 shadow-md disabled:opacity-50"
                          >
                            <Truck className="size-4" />
                            <span>
                              {busyOrderId === task.id ? 'Updating...' : 'Start Delivery (Out For Delivery)'}
                            </span>
                          </button>
                        )}

                        <div className="flex-1 flex flex-col sm:flex-row gap-2">
                          <div className="relative flex-1">
                            <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                            <input
                              type="text"
                              inputMode="numeric"
                              maxLength={6}
                              value={otpInputs[task.id] || ''}
                              onChange={(e) =>
                                setOtpInputs((prev) => ({ ...prev, [task.id]: e.target.value }))
                              }
                              placeholder="Enter 4-digit Customer OTP"
                              className="w-full rounded-full border border-slate-300 bg-slate-50 pl-10 pr-4 py-2.5 text-xs font-mono font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
                            />
                          </div>
                          <button
                            type="button"
                            disabled={busyOrderId === task.id}
                            onClick={() => handleAction(task.id, 'verify_delivery')}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-700 shadow-md disabled:opacity-50 whitespace-nowrap"
                          >
                            <CheckCircle2 className="size-4" />
                            <span>Verify OTP & Deliver</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
