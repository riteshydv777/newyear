'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, ShoppingBag, X, User as UserIcon, Sparkles, LogOut, Package, Shield, Truck, Flame } from 'lucide-react';
import { useCart } from '@/components/cart/cart-provider';
import { useAuth } from '@/components/auth/auth-provider';
import { Logo } from '@/components/site/logo';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Lantern Packs', href: '/#shop' },
  { label: 'Is It Legal? Safety Hub', href: '/#safety-compliance' },
  { label: 'Flight Video', href: '/#video-showcase' },
  { label: 'Eco Standards', href: '/#trust' },
  { label: 'Our Story', href: '/about' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Help & FAQs', href: '/#faqs' },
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
      <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 text-white py-2 px-4 text-center text-xs tracking-wide shadow-sm flex items-center justify-center gap-2.5">
        <Sparkles className="size-3.5 animate-pulse shrink-0" />
        <span className="font-medium">
          <strong>New Year 2027 Reservation:</strong> Guaranteed Pre-Dec 31 Delivery across India • Free Custom Calligraphy Wish Inscription
        </span>
        <span className="hidden md:inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[0.68rem] font-semibold">
          <Truck className="size-3" /> Express Dispatch
        </span>
      </div>

      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300',
          isScrolled
            ? 'border-b border-slate-200/90 bg-white/95 shadow-md shadow-slate-900/5 backdrop-blur-xl'
            : 'border-b border-slate-200/60 bg-white/90 backdrop-blur-md'
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:px-10">
          {/* Logo */}
          <Link href="/" aria-label="MAKE YOUR WISH Home" className="shrink-0 flex items-center gap-2">
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
                <span className="size-7 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 text-sm">
                  ✨
                </span>
                MAKE YOUR WISH
              </span>
              <span className="text-[0.62rem] tracking-[0.25em] text-amber-700 uppercase font-semibold">
                Celestial Sky Lanterns
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-xs font-semibold tracking-wider text-slate-700 uppercase">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="relative py-1 transition-colors hover:text-amber-600 focus-visible:text-amber-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Action Icons & Direct Buy Button */}
          <div className="flex items-center gap-3">
            {/* DIRECT BUY BUTTON */}
            <Link
              href="/#shop"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 px-5 py-2.5 text-xs font-bold tracking-wider text-white shadow-md shadow-amber-500/25 hover:from-amber-700 hover:to-amber-600 hover:shadow-lg transition-all active:scale-95"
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
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs text-slate-800 hover:border-amber-500 transition-colors"
                >
                  <div className="size-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline font-medium text-xs max-w-[100px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                  {user.role === 'admin' && (
                    <span className="rounded bg-amber-600 px-1 py-0.2 text-[0.6rem] font-bold text-white uppercase">
                      Admin
                    </span>
                  )}
                </button>

                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150 text-slate-900">
                    <div className="border-b border-slate-100 px-3 py-2.5">
                      <p className="text-xs font-semibold text-slate-900">{user.name}</p>
                      <p className="text-[0.68rem] text-slate-500 truncate">{user.email}</p>
                    </div>

                    <div className="py-1 text-xs">
                      {user.role === 'admin' && (
                        <Link
                          href="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-amber-700 hover:bg-amber-50 font-medium"
                        >
                          <Shield className="size-4" />
                          <span>Admin Control Center</span>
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
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-amber-500 hover:text-amber-700 transition-colors"
                >
                  Sign In
                </Link>
              </div>
            )}

            {/* Shopping Bag Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag with ${totalQuantity} items`}
              className="relative inline-flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-amber-500 hover:text-amber-600 shadow-sm"
            >
              <ShoppingBag className="size-5" />
              {totalQuantity > 0 && (
                <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-amber-600 text-[0.65rem] font-bold text-white shadow-md animate-bounce">
                  {totalQuantity}
                </span>
              )}
            </button>

            {/* Mobile Navigation Toggle */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              className="inline-flex size-10 items-center justify-center rounded-full text-slate-800 lg:hidden hover:text-amber-600"
            >
              {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
              <span className="sr-only">Toggle navigation menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-slate-200 bg-white px-6 py-6 shadow-xl lg:hidden animate-in slide-in-from-top duration-200"
          >
            <ul className="flex flex-col gap-4 text-base font-semibold text-slate-800">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-1 hover:text-amber-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-slate-200 flex flex-col gap-2 font-sans text-xs">
                <Link
                  href="/terms"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-500 hover:text-amber-600"
                >
                  Terms & Conditions
                </Link>
                <Link
                  href="/privacy"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-500 hover:text-amber-600"
                >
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
