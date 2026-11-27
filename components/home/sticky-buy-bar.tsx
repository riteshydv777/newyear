'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Flame, Sparkles, Truck, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '@/components/cart/cart-provider';

const RECENT_PURCHASES = [
  { name: 'Aarav S.', city: 'Bengaluru', item: 'Twin Star Duo', time: '3 mins ago' },
  { name: 'Pooja M.', city: 'Mumbai', item: 'Celestial Lantern', time: '7 mins ago' },
  { name: 'Vikram R.', city: 'Delhi NCR', item: 'Constellation Grand Box', time: '11 mins ago' },
  { name: 'Ananya S.', city: 'Kolkata', item: 'Twin Star Duo', time: '14 mins ago' },
];

export function StickyBuyBar() {
  const [visible, setVisible] = useState(false);
  const [purchaseIdx, setPurchaseIdx] = useState(0);
  const { totalQuantity, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 450);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Rotate social proof purchases every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPurchaseIdx((prev) => (prev + 1) % RECENT_PURCHASES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const purchase = RECENT_PURCHASES[purchaseIdx];

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-3 sm:p-4 pointer-events-none animate-in slide-in-from-bottom duration-300">
      <div className="mx-auto max-w-4xl rounded-2xl sm:rounded-full bg-white/95 border border-amber-300/80 p-3 sm:px-6 sm:py-3 shadow-2xl shadow-slate-900/15 backdrop-blur-xl pointer-events-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left side: Product thumbnail & recent buyer popup */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative size-11 rounded-full overflow-hidden border border-amber-200 shrink-0 bg-slate-100 hidden sm:block">
            <Image src="/images/product-1.png" alt="Sky lantern" fill className="object-cover" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-serif text-sm font-bold text-slate-900 truncate">
                MAKE YOUR WISH — Sky Lantern
              </span>
              <span className="rounded bg-amber-100 px-1.5 py-0.2 text-[0.65rem] font-bold text-amber-800">
                ₹1,499
              </span>
            </div>
            <p className="text-[0.68rem] text-slate-500 flex items-center gap-1.5 truncate">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                <strong>{purchase.name}</strong> from {purchase.city} ordered {purchase.item} ({purchase.time})
              </span>
            </p>
          </div>
        </div>

        {/* Right side: Unmissable Action Buttons */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          <a
            href="#shop"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-amber-500/30 hover:brightness-110 active:scale-95 transition-all whitespace-nowrap"
          >
            <Flame className="size-4 fill-white animate-pulse" />
            <span>⚡ BUY NOW</span>
          </a>

          <Link
            href="/checkout"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-white hover:border-amber-400 transition-colors whitespace-nowrap"
          >
            <span>Checkout</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
