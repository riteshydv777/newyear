import Image from 'next/image';
import Link from 'next/link';
import { NewYearCountdown } from '@/components/home/new-year-countdown';
import { Sparkles, Flame, ArrowRight, Truck } from 'lucide-react';

export function NewYearCampaign() {
  return (
    <section aria-labelledby="campaign-title" className="relative isolate overflow-hidden bg-gradient-to-b from-amber-50/50 via-amber-100/40 to-white py-20 lg:py-28 border-b border-slate-200">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-5 text-center lg:px-10">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-900 mb-3 shadow-sm">
            <Sparkles className="size-3.5 text-amber-600 animate-spin" />
            Until The Clock Strikes Midnight On 31st December
          </span>
          <h2 id="campaign-title" className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
            The New Year Is Almost Here.{' '}
            <span className="block text-amber-700">Will Your Wish Rise?</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Reserve your lantern before Dec 28 to guarantee express courier arrival before New Year’s Eve.
          </p>
        </div>

        {/* Live Countdown Grid */}
        <div className="w-full max-w-2xl">
          <NewYearCountdown />
        </div>

        {/* Large Prominent Buy CTA */}
        <div className="space-y-3">
          <a
            href="#shop"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 px-10 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-amber-500/30 hover:brightness-110 active:scale-95 transition-all"
          >
            <Flame className="size-5 fill-white" />
            <span>ORDER CELESTIAL LANTERN NOW</span>
            <ArrowRight className="size-4" />
          </a>

          <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5">
            <Truck className="size-3.5 text-amber-600" />
            <span>Express Delivery Guaranteed across India • Inscribe Wish for Free</span>
          </p>
        </div>
      </div>
    </section>
  );
}
