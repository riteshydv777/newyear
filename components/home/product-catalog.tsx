'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/components/cart/cart-provider';
import { formatPrice } from '@/lib/product';
import {
  Sparkles,
  Star,
  Check,
  ShieldCheck,
  Truck,
  ArrowRight,
  Flame,
  ShoppingBag,
  CreditCard,
  Banknote,
  CheckCircle2,
} from 'lucide-react';

interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  price: number;
  original_price: number;
  rating: number;
  reviews_count: number;
  stock_units: number;
  badge?: string;
  description: string;
  details: { label: string; value: string }[];
  images: { src: string; alt: string }[];
}

const FALLBACK_PRODUCTS: ProductItem[] = [
  {
    id: 'make-your-wish-sky-lantern',
    name: 'Celestial Sky Lantern — Single Celebration Pack',
    tagline: 'Pure Ivory Rice Paper with Organic Bamboo Ribs',
    price: 1499,
    original_price: 1999,
    rating: 4.9,
    reviews_count: 486,
    stock_units: 120,
    badge: 'Best Seller',
    description:
      'A hand-crafted celestial lantern created specifically for New Year midnight release. Made from certified flame-retardant ivory rice paper, lightweight organic bamboo ribs, and a drip-free organic beeswax fuel cell. Includes complimentary golden calligraphy wish inscription.',
    details: [
      { label: 'Craft', value: '100% Biodegradable Ivory Rice Paper & Organic Bamboo' },
      { label: 'Size', value: 'Height 85 cm · Flight Diameter 45 cm' },
      { label: 'Fuel Cell', value: 'Clean-burning Non-drip Wax Cell (10-14 min gentle ascent)' },
      { label: 'Wish Service', value: 'Hand-inscribed Gold Calligraphy on Lantern Wing' },
    ],
    images: [
      { src: '/images/product-1.png', alt: 'Ivory sky lantern glowing against night sky' },
      { src: '/images/product-2.png', alt: 'Close-up of golden textured rice paper' },
    ],
  },
  {
    id: 'twin-star-duo-lantern',
    name: 'Twin Star Duo — Couples & Partners Edition (Set of 2)',
    tagline: 'Pair of Harmonized Lanterns to Release Together',
    price: 2499,
    original_price: 3499,
    rating: 5.0,
    reviews_count: 312,
    stock_units: 85,
    badge: 'Couples Favorite',
    description:
      'Double the wonder for you and your partner, best friend, or loved one. Includes two harmonized celestial lanterns, paired calligraphy wish slips, and paired lighting wicks to release together as midnight countdown strikes zero.',
    details: [
      { label: 'Quantity', value: '2 Matching Celestial Sky Lanterns' },
      { label: 'Bonus Gift', value: 'Gold Metallic Wish Marker & Velvet Keepsake Pouch' },
      { label: 'Safety', value: 'Wire-Free, Eco-Safe & DIN 4102-B1 Flame Tested' },
    ],
    images: [
      { src: '/images/product-2.png', alt: 'Twin lanterns glowing side by side' },
      { src: '/images/product-1.png', alt: 'Single glowing lantern' },
    ],
  },
  {
    id: 'midnight-constellation-box',
    name: 'Midnight Constellation — Grand Family Box (Set of 5)',
    tagline: 'Complete Celebration Kit for Family & Gatherings',
    price: 4999,
    original_price: 6999,
    rating: 4.9,
    reviews_count: 189,
    stock_units: 45,
    badge: 'Best Family Value',
    description:
      'The ultimate celebration experience for families and friend groups. Five individually sealed celestial lanterns, five custom wish inscriptions, a protective rigid gift crate, and premium long-reach safety matchsticks.',
    details: [
      { label: 'Quantity', value: '5 Individually Sealed Celestial Sky Lanterns' },
      { label: 'Accessories', value: '5 Gold Wish Ribbons + 2 Metallic Calligraphy Pens' },
      { label: 'Gift Packaging', value: 'Midnight Blue Deluxe Keepsake Rigid Gift Box' },
    ],
    images: [
      { src: '/images/product-3.png', alt: 'Family celebration with multiple lanterns' },
      { src: '/images/product-1.png', alt: 'Grand celestial lantern' },
    ],
  },
];

export function ProductCatalog() {
  const router = useRouter();
  const [products, setProducts] = useState<ProductItem[]>(FALLBACK_PRODUCTS);
  const { addToCart, setCustomWish, openCart, customWish } = useCart();
  const [wishInput, setWishInput] = useState(customWish || '');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  // 1-Click Direct Buy Action -> Direct to /checkout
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

  // Add to Bag action -> Opens drawer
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
    <section id="shop" aria-labelledby="shop-heading" className="bg-[#FAF9F5] py-20 lg:py-28 border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100/60 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-3">
            <Sparkles className="size-3.5 text-amber-700" />
            Official New Year 2027 Reservation
          </span>
          <h2 id="shop-heading" className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
            Choose Your <span className="text-amber-700">Sky Lantern Edition</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Every order includes wire-free biodegradable bamboo lanterns, safe organic beeswax fuel cell, express delivery before 31st December, and complimentary golden calligraphy wish inscription.
          </p>
        </div>

        {/* Floating Notification Alert */}
        {addedNotice && (
          <div className="fixed top-24 right-5 z-50 rounded-2xl bg-slate-900 text-white p-4 shadow-2xl flex items-center gap-3 animate-in slide-in-from-top duration-300">
            <CheckCircle2 className="size-5 text-emerald-400 shrink-0" />
            <span className="text-xs font-medium">{addedNotice}</span>
          </div>
        )}

        {/* Global Wish Composer Box Before Buying */}
        <div className="mb-14 rounded-3xl border border-amber-200/80 bg-white p-6 sm:p-8 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="size-4 text-amber-600 animate-spin" />
                Step 1: Write Your Personal Wish (Free Service)
              </span>
              <p className="text-xs text-slate-500 mt-0.5">
                Write what you want our artisans to inscribe on your lantern in golden lettering before dispatch.
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700 self-start md:self-auto">
              ✓ 100% Free Calligraphy
            </span>
          </div>

          <div className="space-y-3">
            <textarea
              value={wishInput}
              onChange={(e) => {
                setWishInput(e.target.value);
                setCustomWish(e.target.value);
              }}
              rows={2}
              maxLength={300}
              placeholder="e.g. May 2027 bless our family with health, laughter, peace and breakthrough success..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
            />
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{wishInput.length}/300 characters</span>
              <span className="text-amber-800 font-medium">Inscribed by hand with organic golden ink</span>
            </div>
          </div>
        </div>

        {/* 3 Product Editions Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="group relative rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-amber-400/80 transition-all duration-300 flex flex-col justify-between"
            >
              {p.badge && (
                <span className="absolute -top-3.5 left-6 rounded-full bg-gradient-to-r from-amber-600 to-orange-500 px-3.5 py-1 text-[0.68rem] font-bold text-white uppercase tracking-wider shadow-md">
                  {p.badge}
                </span>
              )}

              <div>
                {/* Product Image */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 mb-5">
                  <Image
                    src={p.images?.[0]?.src || '/images/product-1.png'}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[0.68rem] font-bold text-slate-800 shadow-sm border border-slate-200">
                    Eco-Bamboo
                  </span>
                </div>

                {/* Star Rating & Stock status */}
                <div className="flex items-center justify-between text-xs mb-2">
                  <div className="flex items-center gap-1.5 text-amber-500">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-3.5 fill-amber-400 text-amber-500" />
                      ))}
                    </div>
                    <span className="font-bold text-slate-800">{p.rating}</span>
                    <span className="text-slate-400 text-[0.7rem]">({p.reviews_count})</span>
                  </div>

                  <span className="text-[0.7rem] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    ● {p.stock_units} Units Left
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                  {p.name}
                </h3>
                <p className="text-xs font-medium text-amber-800 mt-1">{p.tagline}</p>

                {/* Pricing & Savings */}
                <div className="flex items-baseline gap-3 my-4 py-2 border-y border-slate-100">
                  <span className="font-serif text-3xl font-bold text-amber-700">
                    {formatPrice(p.price)}
                  </span>
                  {p.original_price && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatPrice(p.original_price)}
                    </span>
                  )}
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[0.68rem] font-bold text-emerald-800 uppercase">
                    Save {formatPrice(p.original_price - p.price)}
                  </span>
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

              {/* ACTION BUTTONS: EXPLICIT & UNMISSABLE BUY OPTIONS */}
              <div className="space-y-2.5 pt-4 border-t border-slate-100">
                {/* 1. PRIMARY INSTANT BUY BUTTON */}
                <button
                  type="button"
                  onClick={() => handleDirectBuyNow(p)}
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all"
                >
                  <Flame className="size-4 fill-white" />
                  <span>⚡ BUY NOW — {formatPrice(p.price)}</span>
                </button>

                {/* 2. SECONDARY ADD TO BAG BUTTON */}
                <button
                  type="button"
                  onClick={() => handleAddToBag(p)}
                  className="w-full flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white py-2.5 px-4 text-xs font-semibold text-slate-700 hover:border-amber-500 hover:text-amber-700 hover:bg-amber-50/40 transition-colors"
                >
                  <ShoppingBag className="size-3.5" />
                  <span>Add to Celebration Bag</span>
                </button>

                {/* Trust mini-strip */}
                <div className="flex items-center justify-center gap-4 text-[0.68rem] text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <Truck className="size-3 text-amber-600" /> Free Express Delivery
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Banknote className="size-3 text-emerald-600" /> COD Available
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
