'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { useAuth } from '@/components/auth/auth-provider';
import { formatPrice } from '@/lib/product';
import {
  Shield,
  Sparkles,
  Package,
  TrendingUp,
  Users,
  CheckCircle2,
  Clock,
  Truck,
  Edit,
  Save,
  Search,
  Settings,
  RefreshCw,
  LogOut,
  AlertCircle,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, login, logout, loading: authLoading } = useAuth();

  // Admin login states
  const [adminEmail, setAdminEmail] = useState('admin@makeyourwish.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard states
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'wishes' | 'products' | 'settings'>('overview');
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [wishes, setWishes] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loadingData, setLoadingData] = useState(false);
  const [message, setMessage] = useState('');

  // Search & Filter
  const [orderSearch, setOrderSearch] = useState('');
  const [wishFilter, setWishFilter] = useState('');

  // Editing Product state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editStock, setEditStock] = useState<number>(0);

  const fetchDashboardData = async () => {
    setLoadingData(true);
    try {
      const [statsRes, ordersRes, wishesRes, productsRes, settingsRes] = await Promise.all([
        fetch('/api/admin/stats').then((r) => r.json()),
        fetch('/api/orders').then((r) => r.json()),
        fetch('/api/admin/wishes').then((r) => r.json()),
        fetch('/api/products').then((r) => r.json()),
        fetch('/api/admin/settings').then((r) => r.json()),
      ]);

      if (statsRes.success) setStats(statsRes.stats);
      if (ordersRes.success) setOrders(ordersRes.orders);
      if (wishesRes.success) setWishes(wishesRes.wishes);
      if (productsRes.success) setProducts(productsRes.products);
      if (settingsRes.success) setSettings(settingsRes.settings);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchDashboardData();
    }
  }, [user]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    const res = await login(adminEmail, adminPassword);
    setLoginLoading(false);

    if (res.success && res.user?.role === 'admin') {
      fetchDashboardData();
    } else {
      setLoginError(res.error || 'Access denied. Account is not an administrator.');
    }
  };

  const handleUpdateOrderStatus = async (orderId: number, status: string, trackingNumber?: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_status: status, tracking_number: trackingNumber }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage(`Order #${orderId} status changed to ${status}`);
        setTimeout(() => setMessage(''), 4000);
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveProduct = async (productId: string) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price: editPrice, stock_units: editStock }),
      });
      const data = await res.json();
      if (data.success) {
        setEditingProductId(null);
        setMessage('Product inventory updated in MySQL!');
        setTimeout(() => setMessage(''), 4000);
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage('Site settings updated in MySQL!');
        setTimeout(() => setMessage(''), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // If user is not admin, show Admin Login view
  if (!user || user.role !== 'admin') {
    return (
      <>
        <SiteHeader />
        <main className="min-h-[85vh] flex items-center justify-center px-4 py-16 bg-[#FAF9F5] text-slate-900">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-xl">
            <div className="text-center mb-8">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 mb-3">
                <Shield className="size-7" />
              </span>
              <h1 className="font-serif text-3xl font-bold text-slate-900">Admin Master Control</h1>
              <p className="mt-2 text-xs text-slate-500">
                Log in to control customer orders, wishes, inventory, and site settings.
              </p>
            </div>

            {loginError && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
                {loginError}
              </div>
            )}

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Admin Password
                </label>
                <input
                  type="password"
                  required
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter admin123"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900">
                Default Credentials: <strong>admin@makeyourwish.com</strong> / <strong>admin123</strong>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full rounded-full bg-gradient-to-r from-amber-600 to-amber-500 py-3.5 px-4 text-xs font-bold tracking-wider text-white uppercase hover:brightness-110 transition-all mt-4 shadow-md"
              >
                {loginLoading ? 'Authenticating...' : 'Sign In as Administrator'}
              </button>
            </form>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  // Filtered orders & wishes
  const filteredOrders = orders.filter((o) => {
    const q = orderSearch.toLowerCase();
    return (
      o.order_number?.toLowerCase().includes(q) ||
      o.customer_name?.toLowerCase().includes(q) ||
      o.customer_email?.toLowerCase().includes(q) ||
      o.city?.toLowerCase().includes(q)
    );
  });

  const filteredWishes = wishes.filter((w) => {
    if (!wishFilter) return true;
    return w.wish_tag === wishFilter || w.order_status === wishFilter;
  });

  return (
    <>
      <SiteHeader />
      <main className="bg-[#FAF9F5] text-slate-900 py-10 px-4 sm:px-6 lg:px-10 min-h-screen">
        <div className="mx-auto max-w-7xl">
          {/* Top Admin Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
            <div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-amber-600 px-3 py-0.5 text-xs font-bold text-white uppercase">
                  Master Control
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">Admin Operations Center</h1>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Connected to MySQL Database: <code className="text-amber-800 font-bold bg-amber-100 px-1 py-0.5 rounded">make_your_wish_db</code>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={fetchDashboardData}
                disabled={loadingData}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-amber-500 hover:text-amber-700 shadow-sm transition-colors"
              >
                <RefreshCw className={`size-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                <span>Sync MySQL</span>
              </button>

              <button
                onClick={logout}
                className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-100 transition-colors"
              >
                <LogOut className="size-3.5" />
                <span>Exit Admin</span>
              </button>
            </div>
          </div>

          {/* Alert notification */}
          {message && (
            <div className="mb-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="size-4 shrink-0" />
              <span>{message}</span>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-8">
            {[
              { id: 'overview', label: 'Overview & Analytics', icon: TrendingUp },
              { id: 'orders', label: `Manage Orders (${orders.length})`, icon: Package },
              { id: 'wishes', label: `Customer Wish Wall (${wishes.length})`, icon: Sparkles },
              { id: 'products', label: `Inventory & Pricing (${products.length})`, icon: Edit },
              { id: 'settings', label: 'Celebration Settings', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === tab.id
                      ? 'bg-amber-600 text-white shadow-md'
                      : 'border border-slate-300 bg-white text-slate-700 hover:border-amber-400 hover:text-amber-800'
                  }`}
                >
                  <Icon className="size-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Sales Revenue</p>
                  <p className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-700 mt-2">
                    {formatPrice(stats?.totalRevenue || 0)}
                  </p>
                  <p className="text-[0.7rem] text-emerald-700 font-bold mt-2 flex items-center gap-1">
                    <TrendingUp className="size-3" />
                    Live revenue from MySQL
                  </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Orders Placed</p>
                  <p className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                    {stats?.totalOrders || orders.length}
                  </p>
                  <p className="text-[0.7rem] text-amber-800 font-bold mt-2">
                    {stats?.pendingInscriptions || 0} awaiting wish inscription
                  </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Customer Wishes Written</p>
                  <p className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-700 mt-2">
                    {stats?.totalWishes || wishes.length}
                  </p>
                  <p className="text-[0.7rem] text-slate-500 mt-2">Custom personal prayers & resolutions</p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Registered Users</p>
                  <p className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                    {stats?.totalUsers || 2}
                  </p>
                  <p className="text-[0.7rem] text-slate-500 mt-2">Accounts in MySQL database</p>
                </div>
              </div>

              {/* Recent Orders Table */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="font-serif text-xl font-bold text-slate-900">Recent Customer Orders</h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-bold text-amber-700 hover:underline"
                  >
                    View All Orders →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-700">
                    <thead className="border-b border-slate-100 text-slate-500 uppercase tracking-wider">
                      <tr>
                        <th className="py-3 px-3">Order #</th>
                        <th className="py-3 px-3">Customer</th>
                        <th className="py-3 px-3">Amount</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-3">Custom Wish</th>
                        <th className="py-3 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="hover:bg-slate-50">
                          <td className="py-3 px-3 font-mono font-bold text-amber-700">{order.order_number}</td>
                          <td className="py-3 px-3">
                            <p className="font-bold text-slate-900">{order.customer_name}</p>
                            <p className="text-[0.68rem] text-slate-500">{order.customer_phone}</p>
                          </td>
                          <td className="py-3 px-3 font-serif font-bold text-slate-900">{formatPrice(order.total_amount)}</td>
                          <td className="py-3 px-3">
                            <span className="capitalize rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[0.68rem] font-bold text-slate-800">
                              {order.order_status?.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="py-3 px-3 max-w-[200px] truncate italic text-slate-600">
                            {order.custom_wish ? `"${order.custom_wish}"` : 'None'}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => {
                                const nextStatus =
                                  order.order_status === 'confirmed'
                                    ? 'inscribing_wish'
                                    : order.order_status === 'inscribing_wish'
                                    ? 'shipped'
                                    : 'delivered';
                                handleUpdateOrderStatus(order.id, nextStatus);
                              }}
                              className="rounded-lg bg-amber-50 border border-amber-300 px-3 py-1 text-[0.68rem] text-amber-800 hover:bg-amber-600 hover:text-white font-bold transition-colors"
                            >
                              Advance Status →
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MANAGE ALL ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search by order #, customer, city..."
                    className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:border-amber-500 focus:outline-none shadow-sm"
                  />
                </div>
                <span className="text-xs text-slate-500">
                  Showing {filteredOrders.length} of {orders.length} orders
                </span>
              </div>

              <div className="space-y-5">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-serif text-xl font-bold text-amber-700">{order.order_number}</span>
                          <span className="text-xs text-slate-500">
                            {new Date(order.created_at).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          Customer: <strong className="text-slate-900">{order.customer_name}</strong> • Phone:{' '}
                          <a href={`tel:${order.customer_phone}`} className="text-amber-700 underline font-bold">
                            {order.customer_phone}
                          </a>{' '}
                          • Email: {order.customer_email}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-slate-500">Total Amount</p>
                        <p className="font-serif text-2xl font-bold text-amber-700">{formatPrice(order.total_amount)}</p>
                      </div>
                    </div>

                    {/* Customer Custom Wish Box */}
                    {order.custom_wish && (
                      <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-4">
                        <div className="flex items-center justify-between text-xs text-amber-900 font-bold uppercase tracking-wider mb-1.5">
                          <span className="flex items-center gap-1.5">
                            <Sparkles className="size-3.5 text-amber-600" />
                            Customer&apos;s Inscribed Wish:
                          </span>
                          <span className="text-[0.68rem] text-slate-500 font-normal">Theme: {order.wish_tag}</span>
                        </div>
                        <p className="font-serif text-base text-slate-900 italic font-semibold">&ldquo;{order.custom_wish}&rdquo;</p>
                      </div>
                    )}

                    {/* Address & Courier */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                      <div>
                        <p className="text-slate-900 uppercase tracking-wider font-bold mb-1">Shipping Destination:</p>
                        <p>{order.shipping_address}</p>
                        <p>{order.city}, {order.state} - {order.postal_code}</p>
                      </div>

                      <div>
                        <p className="text-slate-900 uppercase tracking-wider font-bold mb-1">Payment & Dispatch:</p>
                        <p>Method: <strong className="uppercase text-slate-900">{order.payment_method}</strong> ({order.payment_status})</p>
                        <p className="mt-1">Tracking ID: <strong className="font-mono text-slate-900">{order.tracking_number || 'DEL-EXP-992144'}</strong></p>
                      </div>
                    </div>

                    {/* Status Controller */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Change Status:
                        </span>
                        <select
                          value={order.order_status}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 font-semibold focus:border-amber-500 focus:outline-none"
                        >
                          <option value="confirmed">Confirmed (Order Placed)</option>
                          <option value="inscribing_wish">Inscribing Wish on Lantern</option>
                          <option value="shipped">Shipped via Courier</option>
                          <option value="delivered">Delivered to Customer</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleUpdateOrderStatus(order.id, 'inscribing_wish')}
                          className="rounded-full bg-amber-50 border border-amber-300 px-3.5 py-1 text-xs text-amber-800 hover:bg-amber-600 hover:text-white font-bold transition-colors"
                        >
                          Mark Inscribed
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateOrderStatus(order.id, 'shipped')}
                          className="rounded-full bg-blue-50 border border-blue-300 px-3.5 py-1 text-xs text-blue-700 hover:bg-blue-600 hover:text-white font-bold transition-colors"
                        >
                          Mark Shipped
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOMER WISH WALL */}
          {activeTab === 'wishes' && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-amber-300 bg-amber-50/70 p-6 sm:p-8">
                <div className="flex items-center gap-3 text-amber-800 mb-2">
                  <Sparkles className="size-6 text-amber-600" />
                  <h2 className="font-serif text-2xl font-bold text-slate-900">The 2027 Wish Wall & Inscription Desk</h2>
                </div>
                <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                  Here are the individual dreams and prayers submitted by customers across India. Your workshop team can read them, verify them, and check them off once written in golden ink on each sky lantern wing.
                </p>
              </div>

              {/* Filter pills */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setWishFilter('')}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                    wishFilter === '' ? 'bg-amber-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  All Wishes ({wishes.length})
                </button>
                <button
                  onClick={() => setWishFilter('inscribing_wish')}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                    wishFilter === 'inscribing_wish' ? 'bg-amber-500 text-white' : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  Currently Inscribing
                </button>
                <button
                  onClick={() => setWishFilter('shipped')}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                    wishFilter === 'shipped' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  Dispatched
                </button>
              </div>

              {/* Wishes Grid */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredWishes.map((w) => (
                  <div
                    key={w.id}
                    className="rounded-3xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-sm relative overflow-hidden"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[0.68rem] text-amber-800 uppercase tracking-wider mb-3 font-bold">
                        <span>{w.order_number}</span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">{w.wish_tag || 'Blessing'}</span>
                      </div>

                      <p className="font-serif text-lg text-slate-900 italic font-semibold leading-relaxed py-2">
                        &ldquo;{w.custom_wish}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{w.customer_name} ({w.city})</span>
                        <span className="capitalize text-emerald-700 font-bold">
                          {w.order_status?.replace('_', ' ')}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleUpdateOrderStatus(w.id, 'inscribing_wish')}
                        className="w-full rounded-full bg-amber-50 border border-amber-300 py-2 text-xs font-bold uppercase tracking-wider text-amber-800 hover:bg-amber-600 hover:text-white transition-colors"
                      >
                        ✓ Mark Inscribed on Lantern
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PRODUCTS & INVENTORY */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-slate-900">Sky Lantern Catalog & Stock Units</h2>
                  <p className="text-xs text-slate-500 mt-1">Manage pricing and live inventory counts in MySQL.</p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm"
                  >
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-100">
                      <img src={p.images?.[0]?.src || '/images/product-1.png'} alt={p.name} className="object-cover w-full h-full" />
                      {p.badge && (
                        <span className="absolute top-2 left-2 rounded-full bg-amber-600 px-2.5 py-0.5 text-[0.65rem] font-bold text-white uppercase">
                          {p.badge}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">{p.name}</h3>
                      <p className="text-xs text-slate-500 mt-1">{p.tagline}</p>
                    </div>

                    {editingProductId === p.id ? (
                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <div>
                          <label className="text-[0.7rem] font-bold text-slate-700 uppercase">Price (INR):</label>
                          <input
                            type="number"
                            value={editPrice}
                            onChange={(e) => setEditPrice(Number(e.target.value))}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="text-[0.7rem] font-bold text-slate-700 uppercase">Stock Units Available:</label>
                          <input
                            type="number"
                            value={editStock}
                            onChange={(e) => setEditStock(Number(e.target.value))}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-900"
                          />
                        </div>

                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() => handleSaveProduct(p.id)}
                            className="flex-1 rounded-full bg-amber-600 py-2 text-xs font-bold text-white uppercase"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingProductId(null)}
                            className="rounded-full border border-slate-300 px-3 py-2 text-xs text-slate-600"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2 border-t border-slate-100 space-y-2">
                        <div className="flex justify-between items-baseline">
                          <span className="text-xs text-slate-500 font-medium">Selling Price:</span>
                          <span className="font-serif text-xl font-bold text-amber-700">{formatPrice(p.price)}</span>
                        </div>
                        <div className="flex justify-between items-baseline">
                          <span className="text-xs text-slate-500 font-medium">Stock Available:</span>
                          <span className={`text-xs font-bold ${p.stock_units > 10 ? 'text-emerald-700' : 'text-red-600'}`}>
                            {p.stock_units} units
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            setEditingProductId(p.id);
                            setEditPrice(p.price);
                            setEditStock(p.stock_units);
                          }}
                          className="w-full mt-3 flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 py-2 text-xs font-bold text-slate-800 hover:border-amber-500 hover:text-amber-700 transition-colors uppercase"
                        >
                          <Edit className="size-3.5" />
                          <span>Edit Pricing & Stock</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: CELEBRATION SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl mx-auto rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-2">Store & Celebration Settings</h2>
              <p className="text-xs text-slate-500 mb-6">
                Update announcement notices, delivery cutoffs, and concierge contact details stored in MySQL.
              </p>

              <form onSubmit={handleSaveSettings} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Top Announcement Bar Text:
                  </label>
                  <textarea
                    rows={2}
                    value={settings.announcement_bar || ''}
                    onChange={(e) => setSettings({ ...settings, announcement_bar: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Guaranteed Delivery Cutoff Notice:
                  </label>
                  <input
                    type="text"
                    value={settings.express_delivery_cutoff || ''}
                    onChange={(e) => setSettings({ ...settings, express_delivery_cutoff: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Support Phone:
                    </label>
                    <input
                      type="text"
                      value={settings.support_phone || ''}
                      onChange={(e) => setSettings({ ...settings, support_phone: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Support Email:
                    </label>
                    <input
                      type="email"
                      value={settings.support_email || ''}
                      onChange={(e) => setSettings({ ...settings, support_email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 py-3.5 px-6 text-xs font-bold tracking-wider text-white uppercase hover:brightness-110 transition-all mt-6 shadow-md"
                >
                  <Save className="size-4" />
                  <span>Save Settings to MySQL</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
