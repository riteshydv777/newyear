import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export function BrandStory() {
  return (
    <section id="story" aria-labelledby="story-title" className="bg-[#FAF9F5] py-20 lg:py-28 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Visual on Left */}
          <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden rounded-3xl border border-slate-200 shadow-xl bg-white">
            <Image
              src="/images/story-dream.png"
              alt="Person releasing an illuminated golden sky lantern into the evening sky"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-5 shadow-lg border border-amber-200/80">
              <p className="font-serif text-sm font-bold text-slate-900">Handcrafted in Artisan Workshops</p>
              <p className="text-xs text-slate-600 mt-0.5">
                Each lantern is crafted with love and blessed for health, fortune, and peace in 2027.
              </p>
            </div>
          </div>

          {/* Story on Right */}
          <div className="space-y-6">
            <span className="text-xs tracking-[0.25em] text-amber-800 uppercase font-bold flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-amber-600" />
              Our Purpose & Story
            </span>
            <h2 id="story-title" className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 leading-[1.12]">
              Every Wish Begins With A Dream. <span className="text-amber-700">Every Dream Deserves To Rise.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              New Year’s Eve shouldn’t just be noise and hurried countdowns. It is an auspicious threshold — a moment to pause, honor what we have overcome, and invite true light into the year ahead.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              MAKE YOUR WISH was founded to bring back reverence and wonder to New Year celebration. By replacing dangerous industrial metal wire with organic curved bamboo and eco-friendly rice paper, we created a sacred flight experience you can share with your family without hesitation.
            </p>

            <div className="rounded-2xl border-l-4 border-amber-600 bg-amber-50/70 p-4">
              <p className="font-serif text-base font-semibold text-amber-900 italic">
                &ldquo;When a lantern lifts into the midnight atmosphere, it carries more than flame. It carries the unspoken hopes of the people who held it together.&rdquo;
              </p>
            </div>

            <div className="pt-2">
              <a
                href="#shop"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all"
              >
                <span>Order Your Lantern Pack</span>
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
