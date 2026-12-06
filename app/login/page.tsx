'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/auth-provider';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { Sparkles, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      if (res.user?.role === 'admin') {
        router.push('/admin');
      } else if (res.user?.role === 'delivery') {
        router.push('/delivery');
      } else {
        router.push('/orders');
      }
    } else {
      setError(res.error || 'Invalid credentials');
    }
  };

  return (
    <>
      <SiteHeader />
      <main className="min-h-[85vh] flex items-center justify-center px-4 py-16 bg-[#FAF9F5] text-slate-900">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-xl">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs text-amber-900 font-bold mb-3">
              <Sparkles className="size-3.5 text-amber-600" />
              Welcome Back
            </span>
            <h1 className="font-serif text-3xl font-bold text-slate-900">Sign In to Your Account</h1>
            <p className="mt-2 text-xs text-slate-500">
              Access your New Year lantern reservations, custom wishes & order tracking.
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. yourname@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-3 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Quick Demo Credentials hint */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-[0.72rem] text-amber-900 space-y-1">
              <p className="font-bold">Quick Test Accounts:</p>
              <p>• Admin: <code className="bg-amber-100 px-1 py-0.5 rounded font-bold">admin@makeyourwish.com</code> / <code className="bg-amber-100 px-1 py-0.5 rounded font-bold">admin123</code></p>
              <p>• Delivery Rider: <code className="bg-amber-100 px-1 py-0.5 rounded font-bold">rider@makeyourwish.com</code> / <code className="bg-amber-100 px-1 py-0.5 rounded font-bold">rider123</code></p>
              <p>• Customer: <code className="bg-amber-100 px-1 py-0.5 rounded font-bold">user@example.com</code> / <code className="bg-amber-100 px-1 py-0.5 rounded font-bold">user123</code></p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 py-3.5 px-4 text-xs font-bold tracking-wider text-white uppercase hover:brightness-110 transition-all shadow-md mt-6"
            >
              <span>{loading ? 'Verifying...' : 'Sign In'}</span>
              <ArrowRight className="size-4" />
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-500">
            Don&apos;t have an account yet?{' '}
            <Link href="/register" className="text-amber-700 font-bold hover:underline">
              Create an account
            </Link>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-[0.7rem] text-slate-400">
            <ShieldCheck className="size-4 text-emerald-600" />
            <span>256-Bit SSL Encrypted Secure Session</span>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
