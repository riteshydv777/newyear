'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X, Sparkles, ShieldCheck, Truck, Trash2, ArrowRight, Flame } from 'lucide-react';
import { useEffect, useRef, type MouseEvent } from 'react';
import { useCart } from '@/components/cart/cart-provider';
import { formatPrice } from '@/lib/product';

const WISH_PROMPTS = [
  'May 2027 bring peace, vibrant health & joy to our home.',
  'Courage to take leaps, flourish and thrive this year.',
  'Deep love, togetherness and gentle blessings.',
  'Prosperity, purpose and breakthrough achievements.',
];

export function CartDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const {
    items,
    totalQuantity,
    subtotal,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    customWish,
    setCustomWish,
  } = useCart();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    }
    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) closeCart();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      onClose={closeCart}
      onClick={handleBackdropClick}
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-lg bg-white border-l border-slate-200 p-0 text-slate-900 shadow-2xl backdrop:bg-slate-900/40 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <Sparkles className="size-4" />
            </span>
            <h2 id="cart-title" className="font-serif text-xl font-bold text-slate-900">
              Your Celebration Bag
            </h2>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
              {totalQuantity} {totalQuantity === 1 ? 'pack' : 'packs'}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="inline-flex size-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200/60 hover:text-slate-900 transition-colors"
          >
            <X className="size-5" />
            <span className="sr-only">Close bag</span>
          </button>
        </div>

        {/* Free Delivery Bar */}
        <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5 flex items-center gap-2 text-xs text-amber-900 font-semibold">
          <Truck className="size-4 text-amber-700 shrink-0" />
          <span>Guaranteed Pre-New Year Express Delivery across India</span>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="size-20 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
              <Sparkles className="size-8" />
            </div>
            <p className="font-serif text-2xl font-bold text-slate-900">Your bag is empty.</p>
            <p className="max-w-xs text-xs text-slate-500">
              Select a celestial sky lantern to begin customizing your personal wish for the New Year.
            </p>
            <a
              href="/#shop"
              onClick={closeCart}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-amber-700 transition-colors shadow-md"
            >
              <span>Explore Lanterns</span>
              <ArrowRight className="size-4" />
            </a>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6 divide-y divide-slate-100">
            {/* Items List */}
            <div className="space-y-4 pb-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-white border border-slate-200">
                    <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-serif text-sm font-bold text-slate-900 line-clamp-1">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <p className="mt-1 font-serif text-amber-700 text-sm font-bold">
                        {formatPrice(item.price)}
                        {item.originalPrice && (
                          <span className="ml-2 text-xs text-slate-400 line-through font-normal">
                            {formatPrice(item.originalPrice)}
                          </span>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <div className="flex items-center rounded-full border border-slate-300 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="size-7 flex items-center justify-center text-slate-600 hover:text-amber-700 transition-colors text-sm font-bold"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-xs font-bold text-slate-900 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="size-7 flex items-center justify-center text-slate-600 hover:text-amber-700 transition-colors text-sm font-bold"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-xs text-slate-500">
                        Total: {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Wish Section */}
            <div className="pt-6 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold tracking-wider text-amber-900 uppercase flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-amber-600" />
                  Your New Year Wish Inscription
                </label>
                <span className="text-[0.68rem] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Free Service
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Write the dream or blessing you want inscribed onto your lantern in golden lettering:
              </p>

              <textarea
                value={customWish}
                onChange={(e) => setCustomWish(e.target.value)}
                rows={3}
                maxLength={300}
                placeholder="e.g. May 2027 bless our family with health, laughter, and courage to chase all our dreams..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />

              <div className="flex items-center justify-between text-[0.7rem] text-slate-500">
                <span>{customWish.length}/300 characters</span>
                <span className="text-amber-700 italic font-medium">Inscribed with organic golden ink</span>
              </div>

              {/* Quick suggestions */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {WISH_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCustomWish(prompt)}
                    className="text-[0.68rem] rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-600 hover:border-amber-400 hover:text-amber-800 transition-colors text-left truncate max-w-full"
                  >
                    + &ldquo;{prompt.slice(0, 35)}...&rdquo;
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer Checkout CTA */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 p-6 space-y-4">
            <div className="space-y-1">
              <div className="flex items-baseline justify-between">
                <span className="text-xs tracking-wider text-slate-500 uppercase font-semibold">Subtotal</span>
                <span className="font-serif text-2xl font-bold text-slate-900">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-emerald-700 font-medium">
                <span>Express Courier Shipping</span>
                <span>FREE</span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="group flex w-full h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 px-6 py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-[0.99] transition-all"
            >
              <Flame className="size-4 fill-white" />
              <span>PROCEED TO SECURE CHECKOUT</span>
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex items-center justify-center gap-6 pt-1 text-[0.68rem] text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="size-3.5 text-emerald-600" />
                100% Eco-Safe Bamboo
              </span>
              <span className="flex items-center gap-1">
                <Truck className="size-3.5 text-amber-600" />
                Guaranteed Pre-Dec 31
              </span>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
