'use client';

import { Check, X, ShieldCheck, Flame, Leaf, Award, Truck, Lock } from 'lucide-react';

export function TrustBadges() {
  return (
    <section id="trust" className="bg-white py-20 lg:py-28 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        {/* Top 4 Trust Icons Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-16 border-b border-slate-200">
          <div className="flex items-center gap-3.5">
            <div className="size-12 rounded-2xl bg-amber-100/70 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
              <Leaf className="size-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">100% Eco Bamboo</h4>
              <p className="text-xs text-slate-500">Wire-free, biodegradable & bird-safe</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="size-12 rounded-2xl bg-emerald-100/70 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
              <ShieldCheck className="size-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Flame Retardant</h4>
              <p className="text-xs text-slate-500">DIN 4102-B1 certified rice paper</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="size-12 rounded-2xl bg-blue-100/70 border border-blue-200 flex items-center justify-center text-blue-700 shrink-0">
              <Truck className="size-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Express Delivery</h4>
              <p className="text-xs text-slate-500">Guaranteed arrival before Dec 31</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="size-12 rounded-2xl bg-purple-100/70 border border-purple-200 flex items-center justify-center text-purple-700 shrink-0">
              <Lock className="size-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Secure Payments</h4>
              <p className="text-xs text-slate-500">UPI, Cards & Cash on Delivery</p>
            </div>
          </div>
        </div>

        {/* Comparison Heading */}
        <div className="text-center max-w-2xl mx-auto my-14">
          <span className="text-xs tracking-[0.25em] text-amber-800 uppercase font-bold">
            The Safety Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
            Why Discerning Customers Trust <span className="text-amber-700">MAKE YOUR WISH</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            Compare our certified celestial sky lanterns with hazardous, illegal roadside copies.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/60 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {/* Feature Column */}
            <div className="p-6 sm:p-8 space-y-5 bg-white">
              <h3 className="text-lg font-bold text-slate-900">Quality Checklist</h3>
              <ul className="space-y-4 text-xs font-semibold text-slate-600 pt-1">
                <li className="min-h-10 flex items-center">Structural Frame</li>
                <li className="min-h-10 flex items-center">Canopy Paper Material</li>
                <li className="min-h-10 flex items-center">Fuel Cell Technology</li>
                <li className="min-h-10 flex items-center">Flight Duration & Altitude</li>
                <li className="min-h-10 flex items-center">Custom Wish Calligraphy</li>
                <li className="min-h-10 flex items-center">Pre-New Year Guarantee</li>
              </ul>
            </div>

            {/* MAKE YOUR WISH column (highlighted) */}
            <div className="p-6 sm:p-8 bg-amber-50/70 space-y-5 border-y-2 md:border-y-0 md:border-x-2 border-amber-400 relative">
              <div>
                <span className="rounded-full bg-amber-600 px-3 py-0.5 text-[0.65rem] font-bold text-white uppercase tracking-wider">
                  Certified Genuine
                </span>
                <h3 className="text-xl font-bold text-amber-900 mt-1">MAKE YOUR WISH</h3>
              </div>

              <ul className="space-y-4 text-xs text-slate-800 pt-1">
                <li className="min-h-10 flex items-center gap-2 font-medium">
                  <Check className="size-4 text-emerald-600 shrink-0" />
                  <span>100% Organic Bamboo (Wire-Free & Bird-Safe)</span>
                </li>
                <li className="min-h-10 flex items-center gap-2 font-medium">
                  <Check className="size-4 text-emerald-600 shrink-0" />
                  <span>DIN 4102-B1 Flame-Retardant Rice Paper</span>
                </li>
                <li className="min-h-10 flex items-center gap-2 font-medium">
                  <Check className="size-4 text-emerald-600 shrink-0" />
                  <span>Clean Organic Beeswax Non-Drip Fuel Cell</span>
                </li>
                <li className="min-h-10 flex items-center gap-2 font-medium">
                  <Check className="size-4 text-emerald-600 shrink-0" />
                  <span>10 - 14 Mins Gentle Ascent (High Altitude Burnout)</span>
                </li>
                <li className="min-h-10 flex items-center gap-2 font-medium">
                  <Check className="size-4 text-emerald-600 shrink-0" />
                  <span>Included Hand-Inscribed Gold Calligraphy</span>
                </li>
                <li className="min-h-10 flex items-center gap-2 font-medium">
                  <Check className="size-4 text-emerald-600 shrink-0" />
                  <span>Guaranteed Pre-Dec 31 Priority Air Courier</span>
                </li>
              </ul>
            </div>

            {/* Roadside Cheap Knock-offs */}
            <div className="p-6 sm:p-8 space-y-5 bg-white opacity-80">
              <h3 className="text-lg font-semibold text-slate-500">Roadside Cheap Knock-offs</h3>
              <ul className="space-y-4 text-xs text-slate-500 pt-1">
                <li className="min-h-10 flex items-center gap-2">
                  <X className="size-4 text-red-500 shrink-0" />
                  <span>Rusty metal wire (severe hazard to birds & cattle)</span>
                </li>
                <li className="min-h-10 flex items-center gap-2">
                  <X className="size-4 text-red-500 shrink-0" />
                  <span>Thin tissue paper (catches fire immediately when tilted)</span>
                </li>
                <li className="min-h-10 flex items-center gap-2">
                  <X className="size-4 text-red-500 shrink-0" />
                  <span>Kerosene-soaked cloth (smokes heavily & drips hot oil)</span>
                </li>
                <li className="min-h-10 flex items-center gap-2">
                  <X className="size-4 text-red-500 shrink-0" />
                  <span>Unstable 2-minute flight (crashes prematurely)</span>
                </li>
                <li className="min-h-10 flex items-center gap-2">
                  <X className="size-4 text-red-500 shrink-0" />
                  <span>None (Blank, generic paper)</span>
                </li>
                <li className="min-h-10 flex items-center gap-2">
                  <X className="size-4 text-red-500 shrink-0" />
                  <span>No delivery timeline, frequently arrives damaged</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
