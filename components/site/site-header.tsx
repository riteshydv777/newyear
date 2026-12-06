'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, ShoppingBag, X, Sparkles, LogOut, Package, Shield, Truck, Flame } from 'lucide-react';
import { useCart } from '@/components/cart/cart-provider';
import { useAuth } from '@/components/auth/auth-provider';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Lantern Packs', href: '/#shop' },
  { label: 'Track Order', href: '/track' },
  { label: 'Safety Hub', href: '/#safety-compliance' },
  { label: 'Flight Video', href: '/#video-showcase' },
  { label: 'Our Story', href: '/about' },
  { label: 'Reviews', href: '/#reviews' },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const { totalQuantity, openCart } = useCart();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 text-white py-2 px-3 sm:px-4 text-center text-[0.7rem] sm:text-xs tracking-wide shadow-sm flex items-center justify-center gap-2">
        <Sparkles className="size-3.5 shrink-0 hidden sm:inline" />
        <span className="font-medium leading-snug">
          <strong>New Year 2027 Sale:</strong> Sky Lanterns Starting ₹199 • Pre-Dec 31 Express Delivery
        </span>
        <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[0.68rem] font-semibold">
          <Truck className="size-3" /> Free Wish Inscription
        </span>
      </div>

      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300',
          isScrolled
            ? 'border-b border-slate-200/90 bg-white/95 shadow-md shadow-slate-900/5 backdrop-blur-xl'
            : 'border-b border-slate-200/60 bg-white/95 backdrop-blur-md'
        )}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6 lg:px-10">
          {/* Logo */}
          <Link href="/" aria-label="MAKE YOUR WISH Home" className="shrink-0 flex items-center gap-2">
            <div className="flex flex-col">
              <span className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5">
                <span className="size-6 sm:size-7 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 text-xs sm:text-sm">
                  ✨
                </span>
                <span>MAKE YOUR WISH</span>
              </span>
              <span className="text-[0.55rem] sm:text-[0.62rem] tracking-[0.2em] text-amber-700 uppercase font-semibold">
                Celestial Sky Lanterns
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-6 text-xs font-semibold tracking-wider text-slate-700 uppercase">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="relative py-1 transition-colors hover:text-amber-600 focus-visible:text-amber-600 whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Action Icons & Direct Buy Button */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <Link
              href="/#shop"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 px-4 py-2 text-xs font-bold tracking-wider text-white shadow-md shadow-amber-500/25 hover:from-amber-700 hover:to-amber-600 transition-all active:scale-95 whitespace-nowrap"
            >
              <Flame className="size-3.5 fill-white" />
              <span>BUY LANTERN</span>
            </Link>

            {/* User Profile / Login */}
            {user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 sm:px-3 py-1.5 text-xs text-slate-800 hover:border-amber-500 transition-colors"
                >
                  <div className="size-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:inline font-medium text-xs max-w-[90px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                  {user.role === 'admin' && (
                    <span className="rounded bg-amber-600 px-1.5 py-0.5 text-[0.58rem] font-bold text-white uppercase">
                      Admin
                    </span>
                  )}
                  {user.role === 'delivery' && (
                    <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[0.58rem] font-bold text-white uppercase">
                      Rider
                    </span>
                  )}
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl backdrop-blur-xl text-slate-900 z-50">
                    <div className="border-b border-slate-100 px-3 py-2.5">
                      <p className="text-xs font-semibold text-slate-900">{user.name}</p>
                      <p className="text-[0.68rem] text-slate-500 truncate">{user.email}</p>
                    </div>

                    <div className="py-1 text-xs">
                      {user.role === 'admin' && (
                        <Link
                          href="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-amber-700 hover:bg-amber-50 font-semibold"
                        >
                          <Shield className="size-4" />
                          <span>Admin Control Center</span>
                        </Link>
                      )}
                      {(user.role === 'delivery' || user.role === 'admin') && (
                        <Link
                          href="/delivery"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-blue-700 hover:bg-blue-50 font-semibold"
                        >
                          <Truck className="size-4" />
                          <span>Delivery Partner Portal</span>
                        </Link>
                      )}
                      <Link
                        href="/orders"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 font-medium"
                      >
                        <Package className="size-4" />
                        <span>My Orders & Wishes</span>
                      </Link>
                    </div>

                    <div className="border-t border-slate-100 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setIsUserMenuOpen(false);
                          logout();
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors font-medium"
                      >
                        <LogOut className="size-4" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[0.7rem] sm:text-xs font-semibold text-slate-700 hover:border-amber-500 hover:text-amber-700 transition-colors whitespace-nowrap"
              >
                Sign In
              </Link>
            )}

            {/* Shopping Bag Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag with ${totalQuantity} items`}
              className="relative inline-flex size-9 sm:size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-amber-500 hover:text-amber-600 shadow-sm shrink-0"
            >
              <ShoppingBag className="size-4 sm:size-5" />
              {totalQuantity > 0 && (
                <span className="absolute -top-1 -right-1 flex size-4 sm:size-5 items-center justify-center rounded-full bg-amber-600 text-[0.6rem] sm:text-[0.65rem] font-bold text-white shadow-md">
                  {totalQuantity}
                </span>
              )}
            </button>

            {/* Mobile Navigation Toggle */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              className="inline-flex size-9 items-center justify-center rounded-full text-slate-800 lg:hidden hover:text-amber-600 shrink-0"
            >
              {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              <span className="sr-only">Toggle navigation menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-slate-200 bg-white px-5 py-5 shadow-xl lg:hidden"
          >
            <ul className="flex flex-col gap-3 text-sm font-semibold text-slate-800">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-1.5 hover:text-amber-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {user?.role === 'admin' && (
                <li>
                  <Link
                    href="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-1.5 text-amber-700 font-bold"
                  >
                    Admin Control Center
                  </Link>
                </li>
              )}
              {(user?.role === 'delivery' || user?.role === 'admin') && (
                <li>
                  <Link
                    href="/delivery"
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-1.5 text-blue-700 font-bold"
                  >
                    Delivery Partner Portal
                  </Link>
                </li>
              )}
              <li className="pt-2">
                <Link
                  href="/#shop"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-amber-600 py-3 text-xs font-bold uppercase tracking-wider text-white"
                >
                  <Flame className="size-4 fill-white" />
                  <span>Buy Sky Lanterns</span>
                </Link>
              </li>
              <li className="pt-2 border-t border-slate-200 flex gap-4 text-xs text-slate-500">
                <Link href="/terms" onClick={() => setIsMenuOpen(false)} className="hover:text-amber-600">
                  Terms & Conditions
                </Link>
                <Link href="/privacy" onClick={() => setIsMenuOpen(false)} className="hover:text-amber-600">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
