'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/cart/cart-provider';
import { formatPrice } from '@/lib/product';
import { FALLBACK_PRODUCTS, type ProductItem } from '@/lib/products-shared';
import {
  Sparkles,
  Star,
  Check,
  Truck,
  Flame,
  ShoppingBag,
  Banknote,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

export function ProductCatalog({ initialProducts }: { initialProducts?: ProductItem[] }) {
  const router = useRouter();
  const [products, setProducts] = useState<ProductItem[]>(
    initialProducts && initialProducts.length > 0 ? initialProducts : FALLBACK_PRODUCTS
  );
  const { addToCart, setCustomWish, openCart, customWish } = useCart();
  const [wishInput, setWishInput] = useState(customWish || '');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialProducts && initialProducts.length > 0) {
      setProducts(initialProducts);
    }
  }, [initialProducts]);

  const handleDirectBuyNow = (product: ProductItem) => {
    if (wishInput.trim()) {
      setCustomWish(wishInput.trim());
    }
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.original_price,
        image: product.images?.[0]?.src || '/images/product-1.png',
      },
      1
    );
    router.push('/checkout');
  };

  const handleAddToBag = (product: ProductItem) => {
    if (wishInput.trim()) {
      setCustomWish(wishInput.trim());
    }
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.original_price,
        image: product.images?.[0]?.src || '/images/product-1.png',
      },
      1
    );
    setAddedNotice(`Added "${product.name}" to your celebration bag!`);
    setTimeout(() => setAddedNotice(null), 3500);
    openCart();
  };

  return (
    <section
      id="shop"
      aria-labelledby="shop-heading"
      className="bg-[#FAF9F5] py-14 sm:py-20 lg:py-24 border-y border-slate-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100/60 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-3">
            <Sparkles className="size-3.5 text-amber-700" />
            Official New Year 2027 Reservation
          </span>
          <h2 id="shop-heading" className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
            Choose Your <span className="text-amber-700">Sky Lantern Pack</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Every order includes 100% wire-free bamboo lanterns, non-drip beeswax fuel cells, express delivery before Dec 31, and complimentary golden calligraphy wish inscription.
          </p>
        </div>

        {/* Floating Notification Alert */}
        {addedNotice && (
          <div className="fixed top-24 right-4 left-4 sm:left-auto z-50 rounded-2xl bg-slate-900 text-white p-4 shadow-2xl flex items-center gap-3">
            <CheckCircle2 className="size-5 text-emerald-400 shrink-0" />
            <span className="text-xs font-medium">{addedNotice}</span>
          </div>
        )}

        {/* Global Wish Composer Box Before Buying */}
        <div className="mb-10 sm:mb-12 rounded-3xl border border-amber-200/90 bg-white p-5 sm:p-7 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="size-4 text-amber-600" />
                Step 1: Write Your Personal Wish (Free Calligraphy)
              </span>
              <p className="text-xs text-slate-500 mt-0.5">
                Write what you want our artisans to inscribe on your lantern in golden lettering before dispatch.
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700 self-start sm:self-auto shrink-0">
              ✓ 100% Free Service
            </span>
          </div>

          <div className="space-y-2.5">
            <textarea
              value={wishInput}
              onChange={(e) => {
                setWishInput(e.target.value);
                setCustomWish(e.target.value);
              }}
              rows={2}
              maxLength={300}
              placeholder="e.g. May 2027 bless our family with health, laughter, peace and breakthrough success..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>{wishInput.length}/300 characters</span>
              <span className="text-amber-800 font-medium">Inscribed by hand with organic golden ink</span>
            </div>
          </div>
        </div>

        {/* Dynamic Product Grid (Centered 2 columns for 2 products, 3 columns if admin adds more) */}
        <div
          className={`grid gap-6 sm:gap-8 mx-auto ${
            products.length === 1
              ? 'max-w-lg grid-cols-1'
              : products.length === 2
              ? 'max-w-5xl grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {products.map((p) => {
            const savings = Math.max(0, (p.original_price || p.price) - p.price);
            const outOfStock = Number(p.stock_units) <= 0;

            return (
              <div
                key={p.id}
                className="group relative rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-sm hover:shadow-xl hover:border-amber-400/90 transition-all duration-300 flex flex-col justify-between"
              >
                {p.badge && (
                  <span className="absolute -top-3 left-5 z-10 rounded-full bg-gradient-to-r from-amber-600 to-orange-500 px-3.5 py-1 text-[0.68rem] font-bold text-white uppercase tracking-wider shadow-md">
                    {p.badge}
                  </span>
                )}

                <div>
                  {/* Product Image */}
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 mb-5">
                    <Image
                      src={p.images?.[0]?.src || '/images/product-1.png'}
                      alt={p.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[0.68rem] font-bold text-slate-800 shadow-sm border border-slate-200">
                      100% Eco-Bamboo
                    </span>
                  </div>

                  {/* Star Rating & Stock status */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                    <div className="flex items-center gap-1.5 text-amber-500">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="size-3.5 fill-amber-400 text-amber-500" />
                        ))}
                      </div>
                      <span className="font-bold text-slate-800">{p.rating}</span>
                      <span className="text-slate-400 text-[0.7rem]">({p.reviews_count})</span>
                    </div>

                    <span
                      className={`text-[0.7rem] font-bold px-2.5 py-0.5 rounded-full border ${
                        outOfStock
                          ? 'text-red-700 bg-red-50 border-red-200'
                          : 'text-emerald-700 bg-emerald-50 border-emerald-200'
                      }`}
                    >
                      {outOfStock ? 'Out of Stock' : `● ${p.stock_units} Units Left`}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">{p.name}</h3>
                  <p className="text-xs font-semibold text-amber-800 mt-1">{p.tagline}</p>

                  {/* Pricing & Savings */}
                  <div className="flex flex-wrap items-baseline gap-3 my-4 py-2.5 border-y border-slate-100">
                    <span className="text-3xl font-extrabold text-amber-700">{formatPrice(p.price)}</span>
                    {p.original_price > p.price && (
                      <span className="text-sm text-slate-400 line-through">
                        {formatPrice(p.original_price)}
                      </span>
                    )}
                    {savings > 0 && (
                      <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[0.68rem] font-bold text-emerald-800 uppercase">
                        Save {formatPrice(savings)}
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 text-xs text-slate-600 mb-6">
                    {p.details?.slice(0, 3).map((d) => (
                      <li key={d.label} className="flex items-start gap-2">
                        <Check className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-slate-900">{d.label}:</strong> {d.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => handleDirectBuyNow(p)}
                    className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Flame className="size-4 fill-white" />
                    <span>{outOfStock ? 'SOLD OUT' : `BUY NOW — ${formatPrice(p.price)}`}</span>
                  </button>

                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => handleAddToBag(p)}
                    className="w-full flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white py-2.5 px-4 text-xs font-semibold text-slate-700 hover:border-amber-500 hover:text-amber-700 hover:bg-amber-50/40 transition-colors disabled:opacity-50"
                  >
                    <ShoppingBag className="size-3.5" />
                    <span>Add to Celebration Bag</span>
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-3 text-[0.68rem] text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Truck className="size-3 text-amber-600" /> Free Express Delivery
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="size-3 text-blue-600" /> Razorpay UPI / Cards
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Banknote className="size-3 text-emerald-600" /> COD Available
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
