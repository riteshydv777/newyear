'use client';

import { useState, useEffect, useCallback } from 'react';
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
  Edit,
  Save,
  Search,
  Settings,
  RefreshCw,
  LogOut,
  AlertCircle,
  Plus,
  Trash2,
  CreditCard,
  Database,
  Zap,
  MessageSquare,
  Truck,
  KeyRound,
} from 'lucide-react';

type AdminTab = 'overview' | 'orders' | 'delivery' | 'wishes' | 'products' | 'users' | 'settings';

export default function AdminDashboardPage() {
  const { user, login, logout, loading: authLoading } = useAuth();

  // Admin login states
  const [adminEmail, setAdminEmail] = useState('admin@makeyourwish.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard states
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [wishes, setWishes] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [deliveryPartners, setDeliveryPartners] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loadingData, setLoadingData] = useState(false);
  const [message, setMessage] = useState('');
  const [errorBanner, setErrorBanner] = useState('');

  // Filters
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('');
  const [wishFilter, setWishFilter] = useState('');
  const [trackingEdits, setTrackingEdits] = useState<Record<number, string>>({});
  const [deliveryNoteEdits, setDeliveryNoteEdits] = useState<Record<number, string>>({});

  // Delivery Partner creation & password reset states
  const [newPartner, setNewPartner] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [resetPwdId, setResetPwdId] = useState<number | null>(null);
  const [resetPwdVal, setResetPwdVal] = useState('');

  // Full Product Editing state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    tagline: '',
    price: 199,
    original_price: 299,
    stock_units: 100,
    badge: '',
    description: '',
  });

  // Add New Product Modal/Form state
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    tagline: '',
    price: 199,
    original_price: 299,
    stock_units: 50,
    badge: 'New Edition',
    description: '',
    imageSrc: '/images/product-1.png',
  });

  const showToast = (msg: string) => {
    setMessage(msg);
    setErrorBanner('');
    setTimeout(() => setMessage(''), 4000);
  };

  const fetchDashboardData = useCallback(async () => {
    setLoadingData(true);
    setErrorBanner('');
    try {
      const results = await Promise.allSettled([
        fetch('/api/admin/stats').then((r) => r.json()),
        fetch('/api/orders').then((r) => r.json()),
        fetch('/api/admin/wishes').then((r) => r.json()),
        fetch('/api/products').then((r) => r.json()),
        fetch('/api/admin/settings').then((r) => r.json()),
        fetch('/api/admin/users').then((r) => r.json()),
        fetch('/api/reviews').then((r) => r.json()),
        fetch('/api/admin/delivery-partners').then((r) => r.json()),
      ]);

      const extract = (idx: number) =>
        results[idx].status === 'fulfilled' ? (results[idx] as PromiseFulfilledResult<any>).value : null;

      const statsRes = extract(0);
      const ordersRes = extract(1);
      const wishesRes = extract(2);
      const productsRes = extract(3);
      const settingsRes = extract(4);
      const usersRes = extract(5);
      const reviewsRes = extract(6);
      const partnersRes = extract(7);

      if (statsRes?.success) setStats(statsRes.stats);
      else if (statsRes?.error) setErrorBanner(statsRes.error);

      if (ordersRes?.success) {
        setOrders(ordersRes.orders);
        const map: Record<number, string> = {};
        const noteMap: Record<number, string> = {};
        for (const o of ordersRes.orders) {
          map[o.id] = o.tracking_number || '';
          noteMap[o.id] = o.delivery_notes || '';
        }
        setTrackingEdits(map);
        setDeliveryNoteEdits(noteMap);
      }

      if (wishesRes?.success) setWishes(wishesRes.wishes);
      if (productsRes?.success) setProducts(productsRes.products);
      if (settingsRes?.success) setSettings(settingsRes.settings);
      if (usersRes?.success) setCustomers(usersRes.users);
      if (reviewsRes?.success) setReviews(reviewsRes.reviews);
      if (partnersRes?.success) setDeliveryPartners(partnersRes.partners);
    } catch (err: any) {
      setErrorBanner(err?.message || 'Failed to sync dashboard with MySQL.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchDashboardData();
    }
  }, [user, fetchDashboardData]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    const res = await login(adminEmail, adminPassword);
    setLoginLoading(false);

    if (res.success && res.user?.role === 'admin') {
      fetchDashboardData();
    } else if (res.success && res.user?.role !== 'admin') {
      setLoginError('This account is a Customer account, not an Administrator.');
    } else {
      setLoginError(res.error || 'Invalid admin email or password.');
    }
  };

  const handleUpdateOrder = async (
    orderId: number,
    payload: {
      order_status?: string;
      payment_status?: string;
      tracking_number?: string;
      delivery_partner_id?: string | number | null;
      delivery_notes?: string;
    }
  ) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`Order #${orderId} updated in MySQL!`);
        fetchDashboardData();
      } else {
        setErrorBanner(data.error || 'Failed to update order');
      }
    } catch {
      setErrorBanner('Network error updating order');
    }
  };

  const handleDeleteOrder = async (orderId: number, orderNumber: string) => {
    if (!confirm(`Delete order ${orderNumber}? This cannot be undone.`)) return;
    try {
      const res = await fetch(`/api/orders/${orderId}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`Order ${orderNumber} removed.`);
        fetchDashboardData();
      }
    } catch {
      setErrorBanner('Failed to delete order.');
    }
  };

  const handleSaveProduct = async (productId: string) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setEditingProductId(null);
        showToast('Product updated in MySQL & homepage cache refreshed!');
        fetchDashboardData();
      } else {
        setErrorBanner(data.error || 'Failed to save product');
      }
    } catch {
      setErrorBanner('Network error while saving product.');
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newProduct.name,
          tagline: newProduct.tagline,
          price: Number(newProduct.price),
          original_price: Number(newProduct.original_price),
          stock_units: Number(newProduct.stock_units),
          badge: newProduct.badge,
          description: newProduct.description,
          images: [{ src: newProduct.imageSrc, alt: newProduct.name }],
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setShowAddProduct(false);
        setNewProduct({
          name: '',
          tagline: '',
          price: 199,
          original_price: 299,
          stock_units: 50,
          badge: 'New Edition',
          description: '',
          imageSrc: '/images/product-1.png',
        });
        showToast('New product added to store!');
        fetchDashboardData();
      } else {
        setErrorBanner(data.error || 'Failed to create product');
      }
    } catch {
      setErrorBanner('Error adding product');
    }
  };

  const handleDeleteProduct = async (productId: string, productName: string) => {
    if (!confirm(`Delete "${productName}" from your catalog?`)) return;
    try {
      const res = await fetch(`/api/products/${productId}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`Deleted "${productName}".`);
        fetchDashboardData();
      } else {
        setErrorBanner(data.error || 'Failed to delete product');
      }
    } catch {
      setErrorBanner('Network error deleting product.');
    }
  };

  const handleToggleUserRole = async (targetUser: any) => {
    const nextRole = targetUser.role === 'admin' ? 'user' : 'admin';
    if (!confirm(`Change ${targetUser.name}'s role to ${nextRole.toUpperCase()}?`)) return;
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: targetUser.id, role: nextRole }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(data.message);
        fetchDashboardData();
      } else {
        setErrorBanner(data.error || 'Failed to update role');
      }
    } catch {
      setErrorBanner('Error updating user role');
    }
  };

  const handleDeleteReview = async (reviewId: number) => {
    try {
      const res = await fetch(`/api/reviews?id=${reviewId}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('Review removed');
        fetchDashboardData();
      }
    } catch {
      setErrorBanner('Failed to delete review');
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
      if (res.ok && data.success) {
        showToast('Site settings saved & cache cleared!');
      } else {
        setErrorBanner(data.error || 'Failed to save settings');
      }
    } catch {
      setErrorBanner('Error saving settings');
    }
  };

  const handlePurgeCache = async () => {
    try {
      const res = await fetch('/api/health/cache', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast('All Redis & L1 memory caches purged!');
        fetchDashboardData();
      }
    } catch {
      setErrorBanner('Failed to purge cache');
    }
  };

  const handleCreatePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/delivery-partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPartner),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setNewPartner({ name: '', email: '', phone: '', password: '' });
        showToast(data.message);
        fetchDashboardData();
      } else {
        setErrorBanner(data.error || 'Failed to create delivery partner');
      }
    } catch {
      setErrorBanner('Network error creating delivery partner');
    }
  };

  const handleResetPartnerPassword = async (partnerId: number) => {
    if (!resetPwdVal || resetPwdVal.length < 6) {
      setErrorBanner('New password must be at least 6 characters');
      return;
    }
    try {
      const res = await fetch('/api/admin/delivery-partners', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: partnerId, password: resetPwdVal }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setResetPwdId(null);
        setResetPwdVal('');
        showToast('Delivery partner password updated!');
      } else {
        setErrorBanner(data.error || 'Failed to update password');
      }
    } catch {
      setErrorBanner('Network error updating password');
    }
  };

  const handleDeletePartner = async (partnerId: number, name: string) => {
    if (!confirm(`Remove delivery partner "${name}"? Pending tasks will be unassigned.`)) return;
    try {
      const res = await fetch(`/api/admin/delivery-partners?id=${partnerId}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(`Removed delivery partner "${name}"`);
        fetchDashboardData();
      } else {
        setErrorBanner(data.error || 'Failed to delete delivery partner');
      }
    } catch {
      setErrorBanner('Network error deleting partner');
    }
  };

  // Loading session screen
  if (authLoading) {
    return (
      <>
        <SiteHeader />
        <main className="min-h-[75vh] flex items-center justify-center bg-[#FAF9F5]">
          <div className="text-center space-y-3">
            <RefreshCw className="size-8 animate-spin text-amber-600 mx-auto" />
            <p className="text-xs font-semibold text-slate-600">Checking administrator session...</p>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  // If user is not admin, show Admin Login view
  if (!user || user.role !== 'admin') {
    return (
      <>
        <SiteHeader />
        <main className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-[#FAF9F5] text-slate-900">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xl">
            <div className="text-center mb-6">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 mb-3">
                <Shield className="size-7" />
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Admin Master Control</h1>
              <p className="mt-2 text-xs text-slate-500">
                Sign in with an administrator account to control orders, wishes, pricing, Razorpay & users.
              </p>
            </div>

            {user && user.role !== 'admin' && (
              <div className="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900 space-y-2">
                <p>
                  You are currently logged in as customer <strong>{user.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={logout}
                  className="text-xs font-bold text-amber-800 underline hover:text-amber-950"
                >
                  Log out & sign in as Admin →
                </button>
              </div>
            )}

            {loginError && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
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
    const matchesSearch =
      !q ||
      o.order_number?.toLowerCase().includes(q) ||
      o.customer_name?.toLowerCase().includes(q) ||
      o.customer_email?.toLowerCase().includes(q) ||
      o.customer_phone?.toLowerCase().includes(q) ||
      o.razorpay_payment_id?.toLowerCase().includes(q) ||
      o.city?.toLowerCase().includes(q);

    const matchesStatus = !orderStatusFilter || o.order_status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredWishes = wishes.filter((w) => {
    if (!wishFilter) return true;
    return w.wish_tag === wishFilter || w.order_status === wishFilter;
  });

  return (
    <>
      <SiteHeader />
      <main className="bg-[#FAF9F5] text-slate-900 py-8 sm:py-10 px-4 sm:px-6 lg:px-10 min-h-screen overflow-x-hidden">
        <div className="mx-auto max-w-7xl">
          {/* Top Admin Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-amber-600 px-3 py-0.5 text-[0.7rem] font-bold text-white uppercase">
                  Master Control
                </span>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
                  Admin Operations Center
                </h1>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Signed in as <strong>{user.email}</strong> • MySQL: <code className="text-amber-800 font-bold bg-amber-100 px-1.5 py-0.5 rounded">make_your_wish_db</code>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={fetchDashboardData}
                disabled={loadingData}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-amber-500 hover:text-amber-700 shadow-sm transition-colors"
              >
                <RefreshCw className={`size-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                <span>{loadingData ? 'Syncing...' : 'Sync Data'}</span>
              </button>

              <button
                onClick={handlePurgeCache}
                className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100 transition-colors"
              >
                <Zap className="size-3.5" />
                <span>Clear Cache</span>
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

          {/* Alerts */}
          {message && (
            <div className="mb-5 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0" />
              <span>{message}</span>
            </div>
          )}

          {errorBanner && (
            <div className="mb-5 rounded-2xl border border-red-300 bg-red-50 p-4 text-xs font-semibold text-red-700 flex items-center gap-2">
              <AlertCircle className="size-4 shrink-0" />
              <span>{errorBanner}</span>
            </div>
          )}

          {/* Navigation Tabs (Scrollable on Mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-slate-200">
            {[
              { id: 'overview', label: 'Overview & Health', icon: TrendingUp },
              { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
              { id: 'delivery', label: `Delivery Partners (${deliveryPartners.length})`, icon: Truck },
              { id: 'wishes', label: `Wish Wall (${wishes.length})`, icon: Sparkles },
              { id: 'products', label: `Products (${products.length})`, icon: Edit },
              { id: 'users', label: `Customers (${customers.length})`, icon: Users },
              { id: 'settings', label: 'Settings & Reviews', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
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

          {/* TAB 1: OVERVIEW & SYSTEM HEALTH */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Top KPI Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Revenue</p>
                  <p className="text-3xl font-extrabold text-amber-700 mt-2">
                    {formatPrice(stats?.totalRevenue ?? 0)}
                  </p>
                  <p className="text-[0.7rem] text-slate-600 mt-2">
                    Online Paid: <strong className="text-emerald-700">{formatPrice(stats?.paidRevenue ?? 0)}</strong> • COD:{' '}
                    <strong>{formatPrice(stats?.codRevenue ?? 0)}</strong>
                  </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Orders</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-2">
                    {stats?.totalOrders ?? orders.length}
                  </p>
                  <p className="text-[0.7rem] text-amber-800 font-bold mt-2">
                    {stats?.pendingInscriptions ?? 0} awaiting wish calligraphy
                  </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Customer Wishes</p>
                  <p className="text-3xl font-extrabold text-amber-700 mt-2">
                    {stats?.totalWishes ?? wishes.length}
                  </p>
                  <p className="text-[0.7rem] text-slate-500 mt-2">Custom personal 2027 wishes saved</p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Registered Users</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-2">
                    {stats?.totalUsers ?? customers.length}
                  </p>
                  <p className="text-[0.7rem] text-slate-500 mt-2">Accounts in MySQL database</p>
                </div>
              </div>

              {/* Infrastructure & Razorpay Health Strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex items-start gap-3.5">
                  <div className="size-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Database className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">MySQL Pool Status</p>
                    <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                      {stats?.db?.connected ? `Connected (${stats.db.latencyMs}ms)` : 'Checking...'}
                    </p>
                    <p className="text-[0.68rem] text-slate-500 mt-0.5">Pool Limit: 50 concurrent connections</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex items-start gap-3.5">
                  <div className="size-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <Zap className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Cache Engine (L1 + Redis)</p>
                    <p className="text-xs text-blue-700 font-semibold mt-0.5">
                      Hit Ratio: {stats?.cache?.hitRatio || '100%'} • Redis: {stats?.cache?.redisStatus || 'L1 Active'}
                    </p>
                    <p className="text-[0.68rem] text-slate-500 mt-0.5">
                      Hits: {stats?.cache?.hits ?? 0} | Keys Cached: {stats?.cache?.memoryKeysCount ?? 0}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex items-start gap-3.5">
                  <div
                    className={`size-10 rounded-xl flex items-center justify-center shrink-0 ${
                      stats?.razorpayConfigured ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    <CreditCard className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Razorpay Payment Gateway</p>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        stats?.razorpayConfigured ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {stats?.razorpayConfigured
                        ? `Active (${stats.razorpayMode.toUpperCase()} Mode)`
                        : 'Keys Not Set in .env.local'}
                    </p>
                    <p className="text-[0.68rem] text-slate-500 mt-0.5">
                      {stats?.razorpayConfigured
                        ? 'UPI, Cards & NetBanking live'
                        : 'Add RAZORPAY_KEY_ID & SECRET in .env.local'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Recent Orders Table */}
              <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 space-y-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">Recent Customer Orders</h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-bold text-amber-700 hover:underline"
                  >
                    Manage All Orders →
                  </button>
                </div>

                {orders.length === 0 ? (
                  <p className="text-xs text-slate-500 py-8 text-center">No orders placed yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-700 min-w-[600px]">
                      <thead className="border-b border-slate-100 text-slate-500 uppercase tracking-wider">
                        <tr>
                          <th className="py-3 px-3">Order #</th>
                          <th className="py-3 px-3">Customer</th>
                          <th className="py-3 px-3">Amount & Pay</th>
                          <th className="py-3 px-3">Status</th>
                          <th className="py-3 px-3">Custom Wish</th>
                          <th className="py-3 px-3 text-right">Quick Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {orders.slice(0, 6).map((order) => (
                          <tr key={order.id} className="hover:bg-slate-50">
                            <td className="py-3 px-3 font-mono font-bold text-amber-700">{order.order_number}</td>
                            <td className="py-3 px-3">
                              <p className="font-bold text-slate-900">{order.customer_name}</p>
                              <p className="text-[0.68rem] text-slate-500">{order.customer_phone}</p>
                            </td>
                            <td className="py-3 px-3">
                              <p className="font-bold text-slate-900">{formatPrice(order.total_amount)}</p>
                              <p className="text-[0.65rem] uppercase text-slate-500">
                                {order.payment_method} ({order.payment_status})
                              </p>
                            </td>
                            <td className="py-3 px-3">
                              <span className="capitalize rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[0.68rem] font-bold text-slate-800">
                                {order.order_status?.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="py-3 px-3 max-w-[180px] truncate italic text-slate-600">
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
                                  handleUpdateOrder(order.id, { order_status: nextStatus });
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
                )}
              </div>
            </div>
          )}

          {/* TAB 2: MANAGE ALL ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="flex flex-col sm:flex-row gap-3 flex-1">
                  <div className="relative w-full sm:w-80">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                    <input
                      type="text"
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      placeholder="Search order #, name, phone, Razorpay ID..."
                      className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:border-amber-500 focus:outline-none shadow-sm"
                    />
                  </div>
                  <select
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700"
                  >
                    <option value="">All Statuses</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="inscribing_wish">Inscribing Wish</option>
                    <option value="shipped">Dispatched / Assigned</option>
                    <option value="out_for_delivery">Out For Delivery</option>
                    <option value="delivered">Delivered (Verified)</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <span className="text-xs text-slate-500">
                  Showing {filteredOrders.length} of {orders.length} orders
                </span>
              </div>

              <div className="space-y-5">
                {filteredOrders.length === 0 ? (
                  <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-xs text-slate-500">
                    No matching orders found.
                  </div>
                ) : (
                  filteredOrders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 space-y-4 shadow-sm"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="text-lg sm:text-xl font-bold text-amber-700">{order.order_number}</span>
                            <span className="text-xs text-slate-500">
                              {new Date(order.created_at).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase ${
                                order.payment_status === 'paid'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {order.payment_status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1">
                            Customer: <strong className="text-slate-900">{order.customer_name}</strong> •{' '}
                            <a href={`tel:${order.customer_phone}`} className="text-amber-700 underline font-bold">
                              {order.customer_phone}
                            </a>{' '}
                            • {order.customer_email}
                          </p>
                        </div>

                        <div className="sm:text-right">
                          <p className="text-xs text-slate-500">Total Amount</p>
                          <p className="text-2xl font-extrabold text-amber-700">{formatPrice(order.total_amount)}</p>
                        </div>
                      </div>

                      {/* Ordered Items */}
                      {Array.isArray(order.items) && order.items.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {order.items.map((item: any, idx: number) => (
                            <span
                              key={idx}
                              className="rounded-lg bg-slate-100 border border-slate-200 px-3 py-1 text-xs font-medium text-slate-800"
                            >
                              {item.quantity} × {item.product_name} ({formatPrice(item.price)})
                            </span>
                          ))}
                        </div>
                      )}

                      {order.custom_wish && (
                        <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-4">
                          <div className="flex items-center justify-between text-xs text-amber-900 font-bold uppercase tracking-wider mb-1">
                            <span className="flex items-center gap-1.5">
                              <Sparkles className="size-3.5 text-amber-600" />
                              Inscribed Wish:
                            </span>
                            <span className="text-[0.68rem] text-slate-500 font-normal">Theme: {order.wish_tag}</span>
                          </div>
                          <p className="font-serif text-base text-slate-900 italic font-semibold">&ldquo;{order.custom_wish}&rdquo;</p>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                        <div>
                          <p className="text-slate-900 uppercase tracking-wider font-bold mb-1">Shipping Destination:</p>
                          <p>{order.shipping_address}</p>
                          <p>{order.city}, {order.state} - {order.postal_code}</p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-2">
                            {order.delivery_otp && (
                              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 border border-amber-300 px-2 py-0.5 font-mono font-bold text-amber-900">
                                <KeyRound className="size-3" />
                                Customer OTP: {order.delivery_otp}
                              </span>
                            )}
                            {order.delivery_verified ? (
                              <span className="rounded-md bg-emerald-100 border border-emerald-300 px-2 py-0.5 font-bold text-emerald-800">
                                ✓ OTP Verified Delivered
                              </span>
                            ) : null}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-slate-900 uppercase tracking-wider font-bold">Payment & Tracking:</p>
                          <p>
                            Method: <strong className="uppercase text-slate-900">{order.payment_method}</strong>
                            {order.razorpay_payment_id && (
                              <span className="ml-2 font-mono text-[0.68rem] text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                                RZP: {order.razorpay_payment_id}
                              </span>
                            )}
                          </p>
                          <div className="flex items-center gap-2 pt-1">
                            <input
                              type="text"
                              value={trackingEdits[order.id] ?? order.tracking_number ?? ''}
                              onChange={(e) => setTrackingEdits({ ...trackingEdits, [order.id]: e.target.value })}
                              placeholder="Tracking ID"
                              className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-mono text-slate-900"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateOrder(order.id, { tracking_number: trackingEdits[order.id] || '' })
                              }
                              className="rounded-lg bg-slate-800 px-3 py-1 text-xs font-bold text-white hover:bg-slate-700"
                            >
                              Save ID
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Assign Delivery Partner Bar */}
                      <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2 font-bold text-blue-950 shrink-0">
                          <Truck className="size-4 text-blue-600" />
                          <span>Delivery Partner Assignment:</span>
                        </div>
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-2">
                          <select
                            value={order.delivery_partner_id || ''}
                            onChange={(e) =>
                              handleUpdateOrder(order.id, {
                                delivery_partner_id: e.target.value ? Number(e.target.value) : null,
                                order_status:
                                  e.target.value && (order.order_status === 'confirmed' || order.order_status === 'inscribing_wish')
                                    ? 'shipped'
                                    : undefined,
                              })
                            }
                            className="sm:col-span-5 rounded-xl border border-blue-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
                          >
                            <option value="">-- Select Delivery Partner --</option>
                            {deliveryPartners.map((dp) => (
                              <option key={dp.id} value={dp.id}>
                                {dp.name} ({dp.phone || dp.email})
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={deliveryNoteEdits[order.id] ?? order.delivery_notes ?? ''}
                            onChange={(e) =>
                              setDeliveryNoteEdits({ ...deliveryNoteEdits, [order.id]: e.target.value })
                            }
                            placeholder="Location note / landmark for rider..."
                            className="sm:col-span-5 rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs text-slate-900"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateOrder(order.id, {
                                delivery_notes: deliveryNoteEdits[order.id] || '',
                              })
                            }
                            className="sm:col-span-2 rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700"
                          >
                            Save Note
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        <div className="flex flex-wrap items-center gap-3">
                          <select
                            value={order.order_status}
                            onChange={(e) => handleUpdateOrder(order.id, { order_status: e.target.value })}
                            className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 font-semibold"
                          >
                            <option value="confirmed">Order Confirmed</option>
                            <option value="inscribing_wish">Inscribing Wish</option>
                            <option value="shipped">Dispatched / Rider Assigned</option>
                            <option value="out_for_delivery">Out For Delivery</option>
                            <option value="delivered">Delivered (Verified)</option>
                            <option value="cancelled">Cancelled</option>
                          </select>

                          <select
                            value={order.payment_status}
                            onChange={(e) => handleUpdateOrder(order.id, { payment_status: e.target.value })}
                            className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 font-semibold"
                          >
                            <option value="pending">Payment: Pending</option>
                            <option value="paid">Payment: Paid</option>
                            <option value="failed">Payment: Failed</option>
                          </select>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => handleUpdateOrder(order.id, { order_status: 'inscribing_wish' })}
                            className="rounded-full bg-amber-50 border border-amber-300 px-3 py-1 text-xs text-amber-800 hover:bg-amber-600 hover:text-white font-bold transition-colors"
                          >
                            Mark Inscribed
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpdateOrder(order.id, { order_status: 'shipped' })}
                            className="rounded-full bg-blue-50 border border-blue-300 px-3 py-1 text-xs text-blue-700 hover:bg-blue-600 hover:text-white font-bold transition-colors"
                          >
                            Mark Shipped
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteOrder(order.id, order.order_number)}
                            className="rounded-full bg-red-50 border border-red-200 px-3 py-1 text-xs text-red-600 hover:bg-red-600 hover:text-white font-bold transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 2B: DELIVERY PARTNERS MANAGEMENT */}
          {activeTab === 'delivery' && (
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Create New Delivery Partner Form */}
              <div className="lg:col-span-5 rounded-3xl border-2 border-blue-200 bg-white p-6 sm:p-8 shadow-sm space-y-5 self-start">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[0.68rem] font-bold uppercase text-blue-800 mb-2">
                    <Truck className="size-3.5 text-blue-600" />
                    Add New Delivery Rider
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">Create Delivery Partner Account</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Set an email and password here and share it with your delivery person. They can sign in at <code className="bg-slate-100 px-1 rounded font-bold">/delivery</code>.
                  </p>
                </div>

                <form onSubmit={handleCreatePartner} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Suresh Yadav"
                      value={newPartner.name}
                      onChange={(e) => setNewPartner({ ...newPartner, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Login Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. suresh.delivery@makeyourwish.com"
                      value={newPartner.email}
                      onChange={(e) => setNewPartner({ ...newPartner, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 00000"
                      value={newPartner.phone}
                      onChange={(e) => setNewPartner({ ...newPartner, phone: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Assign Password * (min 6 chars)
                    </label>
                    <input
                      type="text"
                      required
                      minLength={6}
                      placeholder="e.g. Rider@2027"
                      value={newPartner.password}
                      onChange={(e) => setNewPartner({ ...newPartner, password: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs font-mono text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 py-3 px-6 text-xs font-bold uppercase tracking-wider text-white hover:bg-blue-700 shadow-md transition-all mt-2"
                  >
                    <Plus className="size-4" />
                    <span>Create Rider Login</span>
                  </button>
                </form>
              </div>

              {/* Delivery Partners List */}
              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Active Delivery Fleet ({deliveryPartners.length})</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Assign orders to these riders from the Orders tab. Manage credentials & track COD cash collected.
                    </p>
                  </div>

                  {deliveryPartners.length === 0 ? (
                    <p className="text-xs text-slate-500 py-8 text-center">No delivery partners created yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {deliveryPartners.map((dp) => (
                        <div key={dp.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-bold text-slate-900">{dp.name}</p>
                              <p className="text-xs text-slate-600">
                                Email: <strong className="font-mono">{dp.email}</strong> • Phone:{' '}
                                <strong>{dp.phone || '—'}</strong>
                              </p>
                            </div>
                            <div className="flex items-center gap-2 text-[0.7rem] font-bold">
                              <span className="rounded-full bg-amber-100 text-amber-900 px-2.5 py-1">
                                Active: {dp.active_tasks || 0}
                              </span>
                              <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-1">
                                Delivered: {dp.completed_deliveries || 0}
                              </span>
                              <span className="rounded-full bg-blue-100 text-blue-800 px-2.5 py-1">
                                COD Cash: {formatPrice(Number(dp.cod_collected) || 0)}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                            {resetPwdId === dp.id ? (
                              <div className="flex items-center gap-2 flex-1">
                                <input
                                  type="text"
                                  value={resetPwdVal}
                                  onChange={(e) => setResetPwdVal(e.target.value)}
                                  placeholder="New password (min 6 chars)"
                                  className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleResetPartnerPassword(dp.id)}
                                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white"
                                >
                                  Update
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setResetPwdId(null);
                                    setResetPwdVal('');
                                  }}
                                  className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setResetPwdId(dp.id);
                                    setResetPwdVal('');
                                  }}
                                  className="text-xs font-bold text-blue-700 hover:underline"
                                >
                                  Reset Password
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeletePartner(dp.id, dp.name)}
                                  className="text-xs font-bold text-red-600 hover:underline"
                                >
                                  Remove Rider
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOMER WISH WALL */}
          {activeTab === 'wishes' && (
            <div className="space-y-6">
              <div className="rounded-3xl border border-amber-300 bg-amber-50/70 p-6 sm:p-8">
                <div className="flex items-center gap-3 text-amber-800 mb-2">
                  <Sparkles className="size-6 text-amber-600" />
                  <h2 className="text-2xl font-bold text-slate-900">The 2027 Wish Wall & Inscription Desk</h2>
                </div>
                <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                  Review custom dreams and resolutions submitted by customers and mark them once hand-inscribed in golden ink.
                </p>
              </div>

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

              {filteredWishes.length === 0 ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-xs text-slate-500">
                  No wishes match this filter yet.
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredWishes.map((w) => (
                    <div
                      key={w.id}
                      className="rounded-3xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-sm"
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
                          onClick={() => handleUpdateOrder(w.id, { order_status: 'inscribing_wish' })}
                          className="w-full rounded-full bg-amber-50 border border-amber-300 py-2 text-xs font-bold uppercase tracking-wider text-amber-800 hover:bg-amber-600 hover:text-white transition-colors"
                        >
                          ✓ Mark Inscribed on Lantern
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: FULL PRODUCT & PRICING MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Product Catalog, Pricing & Stock Control</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Edit prices (currently ₹199 & ₹349), stock units, titles, or add/remove packs. Changes go live immediately!
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddProduct(!showAddProduct)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-amber-700 shadow-md"
                >
                  <Plus className="size-4" />
                  <span>{showAddProduct ? 'Close Form' : 'Add New Product'}</span>
                </button>
              </div>

              {/* Add Product Form */}
              {showAddProduct && (
                <form
                  onSubmit={handleCreateProduct}
                  className="rounded-3xl border-2 border-amber-300 bg-white p-6 sm:p-8 space-y-4 shadow-md"
                >
                  <h3 className="text-lg font-bold text-slate-900">Create New Lantern Pack</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Product Title (e.g. Family Pack of 5)"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                      className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Tagline (e.g. 5 Eco-Bamboo Sky Lanterns)"
                      value={newProduct.tagline}
                      onChange={(e) => setNewProduct({ ...newProduct, tagline: e.target.value })}
                      className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs"
                    />
                    <input
                      type="number"
                      required
                      placeholder="Selling Price (INR)"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                      className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs"
                    />
                    <input
                      type="number"
                      placeholder="Original MRP (INR)"
                      value={newProduct.original_price}
                      onChange={(e) => setNewProduct({ ...newProduct, original_price: Number(e.target.value) })}
                      className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs"
                    />
                    <input
                      type="number"
                      placeholder="Stock Units"
                      value={newProduct.stock_units}
                      onChange={(e) => setNewProduct({ ...newProduct, stock_units: Number(e.target.value) })}
                      className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Badge (e.g. Best Seller)"
                      value={newProduct.badge}
                      onChange={(e) => setNewProduct({ ...newProduct, badge: e.target.value })}
                      className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Product Description..."
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white uppercase hover:bg-emerald-700"
                  >
                    Create Product in MySQL
                  </button>
                </form>
              )}

              <div className="grid gap-6 md:grid-cols-2">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm"
                  >
                    <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100">
                      <img src={p.images?.[0]?.src || '/images/product-1.png'} alt={p.name} className="object-cover w-full h-full" />
                      {p.badge && (
                        <span className="absolute top-2.5 left-2.5 rounded-full bg-amber-600 px-3 py-0.5 text-[0.65rem] font-bold text-white uppercase">
                          {p.badge}
                        </span>
                      )}
                    </div>

                    {editingProductId === p.id ? (
                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <div>
                          <label className="text-[0.7rem] font-bold text-slate-700 uppercase">Product Name:</label>
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="text-[0.7rem] font-bold text-slate-700 uppercase">Tagline:</label>
                          <input
                            type="text"
                            value={editForm.tagline}
                            onChange={(e) => setEditForm({ ...editForm, tagline: e.target.value })}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-900"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="text-[0.68rem] font-bold text-slate-700 uppercase">Price (₹):</label>
                            <input
                              type="number"
                              value={editForm.price}
                              onChange={(e) => setEditForm({ ...editForm, price: Number(e.target.value) })}
                              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-900"
                            />
                          </div>
                          <div>
                            <label className="text-[0.68rem] font-bold text-slate-700 uppercase">MRP (₹):</label>
                            <input
                              type="number"
                              value={editForm.original_price}
                              onChange={(e) => setEditForm({ ...editForm, original_price: Number(e.target.value) })}
                              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-900"
                            />
                          </div>
                          <div>
                            <label className="text-[0.68rem] font-bold text-slate-700 uppercase">Stock:</label>
                            <input
                              type="number"
                              value={editForm.stock_units}
                              onChange={(e) => setEditForm({ ...editForm, stock_units: Number(e.target.value) })}
                              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-900"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-[0.7rem] font-bold text-slate-700 uppercase">Badge:</label>
                          <input
                            type="text"
                            value={editForm.badge}
                            onChange={(e) => setEditForm({ ...editForm, badge: e.target.value })}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-2 text-xs text-slate-900"
                          />
                        </div>

                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() => handleSaveProduct(p.id)}
                            className="flex-1 rounded-full bg-amber-600 py-2.5 text-xs font-bold text-white uppercase hover:bg-amber-700"
                          >
                            Save Changes
                          </button>
                          <button
                            onClick={() => setEditingProductId(null)}
                            className="rounded-full border border-slate-300 px-4 py-2.5 text-xs text-slate-600"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 leading-snug">{p.name}</h3>
                          <p className="text-xs text-slate-500 mt-1">{p.tagline}</p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 space-y-2">
                          <div className="flex justify-between items-baseline">
                            <span className="text-xs text-slate-500 font-medium">Selling Price / MRP:</span>
                            <div className="flex items-baseline gap-2">
                              <span className="text-xl font-extrabold text-amber-700">{formatPrice(p.price)}</span>
                              <span className="text-xs text-slate-400 line-through">{formatPrice(p.original_price)}</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-baseline">
                            <span className="text-xs text-slate-500 font-medium">Stock Available:</span>
                            <span className={`text-xs font-bold ${p.stock_units > 15 ? 'text-emerald-700' : 'text-red-600'}`}>
                              {p.stock_units} units
                            </span>
                          </div>

                          <div className="flex gap-2 pt-3">
                            <button
                              onClick={() => {
                                setEditingProductId(p.id);
                                setEditForm({
                                  name: p.name,
                                  tagline: p.tagline || '',
                                  price: p.price,
                                  original_price: p.original_price || p.price,
                                  stock_units: p.stock_units,
                                  badge: p.badge || '',
                                  description: p.description || '',
                                });
                              }}
                              className="flex-1 flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-slate-50 py-2.5 text-xs font-bold text-slate-800 hover:border-amber-500 hover:text-amber-700 transition-colors uppercase"
                            >
                              <Edit className="size-3.5" />
                              <span>Edit Product</span>
                            </button>

                            <button
                              onClick={() => handleDeleteProduct(p.id, p.name)}
                              className="rounded-full border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                              title="Delete Product"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: CUSTOMERS & USERS */}
          {activeTab === 'users' && (
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Registered Customers & Accounts</h2>
                <p className="text-xs text-slate-500 mt-1">
                  All registered accounts in MySQL with order history and role controls.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700 min-w-[650px]">
                  <thead className="border-b border-slate-100 text-slate-500 uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-3">User</th>
                      <th className="py-3 px-3">Phone</th>
                      <th className="py-3 px-3">Role</th>
                      <th className="py-3 px-3">Orders</th>
                      <th className="py-3 px-3">Total Spent</th>
                      <th className="py-3 px-3 text-right">Access Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {customers.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="py-3 px-3">
                          <p className="font-bold text-slate-900">{c.name}</p>
                          <p className="text-[0.7rem] text-slate-500">{c.email}</p>
                        </td>
                        <td className="py-3 px-3">{c.phone || '—'}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase ${
                              c.role === 'admin'
                                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {c.role}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-bold">{c.orders_count}</td>
                        <td className="py-3 px-3 font-bold text-amber-700">{formatPrice(Number(c.total_spent) || 0)}</td>
                        <td className="py-3 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleToggleUserRole(c)}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-[0.68rem] font-bold text-slate-700 hover:border-amber-500 hover:text-amber-700"
                          >
                            {c.role === 'admin' ? 'Set Customer' : 'Make Admin'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS & REVIEWS MODERATION */}
          {activeTab === 'settings' && (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Store & Celebration Settings</h2>
                <p className="text-xs text-slate-500 mb-6">
                  Update announcement notices, delivery cutoffs, and support contact details in MySQL.
                </p>

                <form onSubmit={handleSaveSettings} className="space-y-4">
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
                    className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 py-3.5 px-6 text-xs font-bold tracking-wider text-white uppercase hover:brightness-110 transition-all shadow-md"
                  >
                    <Save className="size-4" />
                    <span>Save Settings to MySQL</span>
                  </button>
                </form>
              </div>

              {/* Reviews Moderation */}
              <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="size-5 text-amber-600" />
                  <h2 className="text-xl font-bold text-slate-900">Customer Reviews ({reviews.length})</h2>
                </div>
                <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">
                          {rev.author_name} ({rev.city}) • ★ {rev.rating}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteReview(rev.id)}
                          className="text-red-600 hover:underline font-bold"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="text-slate-600">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
