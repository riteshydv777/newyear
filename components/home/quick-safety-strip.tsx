'use client';

import { ShieldCheck, Compass, Leaf, Flame, Truck, Info, CheckCircle2 } from 'lucide-react';

export function QuickSafetyStrip() {
  return (
    <div className="relative border-y border-amber-200/90 bg-gradient-to-r from-amber-50 via-orange-50/70 to-amber-50 py-3.5 px-4 overflow-hidden shadow-inner">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        {/* Left Side: Compliance Status Badge */}
        <div className="flex items-center gap-2 font-bold text-amber-950 shrink-0">
          <span className="flex size-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="rounded-md bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[0.7rem] font-extrabold uppercase tracking-wider border border-emerald-300">
            100% Legal & Certified Safe
          </span>
          <span className="hidden sm:inline text-amber-800/80">• Made strictly with Wire-Free Organic Bamboo</span>
        </div>

        {/* Center / Scrolling Badges */}
        <div className="flex items-center flex-wrap justify-center gap-x-5 gap-y-1.5 font-semibold text-slate-700">
          <div className="flex items-center gap-1.5 hover:text-amber-700 transition-colors">
            <Leaf className="size-3.5 text-emerald-600" />
            <span>0% Metal Wire (Bird & Tree Safe)</span>
          </div>

          <div className="flex items-center gap-1.5 hover:text-amber-700 transition-colors">
            <Flame className="size-3.5 text-orange-600" />
            <span>DIN 4102-B1 Fire Retardant Paper</span>
          </div>

          <div className="flex items-center gap-1.5 hover:text-amber-700 transition-colors">
            <Compass className="size-3.5 text-blue-600" />
            <span>DGCA 15km Airport Protocol</span>
          </div>

          <div className="flex items-center gap-1.5 hover:text-amber-700 transition-colors">
            <Truck className="size-3.5 text-amber-600" />
            <span>Pan-India Pre-Dec 31 Delivery</span>
          </div>
        </div>

        {/* Right side CTA anchor to Safety Hub */}
        <a
          href="#safety-compliance"
          className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 font-bold text-[0.72rem] text-amber-900 border border-amber-300 shadow-xs hover:bg-amber-100 hover:border-amber-400 transition-all shrink-0"
        >
          <Info className="size-3 text-amber-600" />
          <span>Read Flight Safety Rules ↓</span>
        </a>
      </div>
    </div>
  );
}
