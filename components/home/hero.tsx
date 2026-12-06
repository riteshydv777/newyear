'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  ShieldCheck,
  Star,
  Truck,
  Flame,
  ArrowRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatPrice } from '@/lib/product';

export function Hero({ startingPrice = 199 }: { startingPrice?: number }) {
  const [activeTab, setActiveTab] = useState<'video' | 'preview'>('video');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [heroWish, setHeroWish] = useState('May 2027 bring peace, abundance, and joy.');

  // Ensure muted autoplay starts reliably after React hydration
  useEffect(() => {
    const vid = videoRef.current;
    if (activeTab === 'video' && vid) {
      vid.muted = isMuted;
      vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [activeTab]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-amber-50/70 via-white to-[#FBFAF8] pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20">
      {/* Lightweight ambient background glow */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[90vw] max-w-[800px] h-[300px] bg-gradient-to-r from-amber-200/30 via-orange-100/35 to-amber-200/30 blur-3xl -z-10 rounded-full pointer-events-none" />

      {/* Subtle Floating Lanterns (GPU-only CSS animations) */}
      <div aria-hidden="true" className="hidden md:block pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[6%] top-[12%] w-16 h-24 rounded-full bg-gradient-to-t from-amber-500/25 via-amber-300/15 to-transparent blur-sm animate-[floatLantern_7s_ease-in-out_infinite]" />
        <div className="absolute left-[5%] top-[28%] w-12 h-20 rounded-full bg-gradient-to-t from-amber-500/20 via-amber-300/10 to-transparent blur-sm animate-[floatLantern_9s_ease-in-out_infinite_1.5s]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Copy, Trust Signals & Direct CTAs */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100/70 px-3.5 py-1 shadow-xs">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[0.68rem] sm:text-xs font-extrabold text-amber-900 tracking-wide uppercase">
                New Year 2027 Celebration Batch • Starts {formatPrice(startingPrice)}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.12] text-slate-900 tracking-tight">
              One Night. A Thousand Dreams.{' '}
              <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700">
                Release Your Wish.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              India’s certified 100% biodegradable celestial sky lanterns. Crafted from wire-free organic bamboo and DIN 4102-B1 fire-retardant rice paper. Inscribe your wish for 2027 and watch it ascend into the midnight sky.
            </p>

            {/* Trust highlights checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-xs font-semibold text-slate-700 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
                <span>100% Wire-Free Bamboo</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <Truck className="size-4 text-amber-600 shrink-0" />
                <span>Pre-Dec 31 Delivery</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <Sparkles className="size-4 text-amber-600 shrink-0" />
                <span>Free Gold Inscription</span>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#shop"
                className="group flex h-12 sm:h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 px-6 sm:px-7 text-xs sm:text-sm font-bold tracking-wider text-white shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all"
              >
                <Flame className="size-4 fill-white" />
                <span>BUY LANTERN — FROM {formatPrice(startingPrice)}</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#safety-compliance"
                className="flex h-12 sm:h-13 items-center justify-center gap-2 rounded-full border-2 border-slate-300 bg-white px-5 text-xs font-bold text-slate-800 hover:border-amber-500 hover:text-amber-800 hover:bg-amber-50/50 shadow-xs transition-all"
              >
                <ShieldCheck className="size-4 text-emerald-600" />
                <span>Is It Legal? Safety Guide</span>
              </a>
            </div>

            {/* Social proof strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3 border-t border-slate-200/90">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3.5 fill-amber-400 text-amber-500" />
                ))}
              </div>
              <p className="text-xs text-slate-600 font-medium">
                <strong className="text-slate-900 font-bold">4.9/5 Rating</strong> • 18,400+ Wishes Released Across India
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Video & Wish Switcher */}
          <div className="lg:col-span-5 relative max-w-md mx-auto w-full lg:max-w-none">
            <div className="flex items-center justify-center gap-2 mb-3 bg-amber-100/60 p-1 rounded-full border border-amber-200/80 max-w-xs mx-auto">
              <button
                type="button"
                onClick={() => setActiveTab('video')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'video'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-amber-900 hover:text-amber-950'
                }`}
              >
                <Play className="size-3 fill-current" />
                <span>Festival Video</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'preview'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-amber-900 hover:text-amber-950'
                }`}
              >
                <Sparkles className="size-3" />
                <span>Wish Preview</span>
              </button>
            </div>

            <div className="relative aspect-[4/4.3] sm:aspect-[4/4.6] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-950">
              {activeTab === 'video' ? (
                <div className="relative w-full h-full bg-slate-950 flex items-center justify-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    poster="/images/hero-sky.png"
                    className="w-full h-full object-cover"
                  >
                    <source src="/videos/sky-lanterns.webm" type="video/webm" />
                  </video>

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/40 pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 rounded-full bg-slate-900/80 backdrop-blur-md px-3 py-1 text-[0.68rem] font-bold text-white border border-white/20 flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-red-500 animate-pulse" />
                    <span>Live Sky Lantern Flight</span>
                  </div>

                  <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 z-20">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Toggle play video"
                      className="size-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center hover:bg-white shadow-sm"
                    >
                      {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5 ml-0.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label="Toggle mute"
                      className="size-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center hover:bg-white shadow-sm"
                    >
                      {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
                    </button>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl bg-white/95 p-3.5 shadow-xl backdrop-blur-md border border-amber-200">
                    <div className="flex items-center justify-between text-[0.65rem] text-amber-800 font-bold uppercase tracking-wider mb-1">
                      <span className="flex items-center gap-1">
                        <Flame className="size-3 text-orange-600 fill-orange-500" />
                        Mass Lantern Flight
                      </span>
                      <span className="text-emerald-700 font-extrabold">In Stock</span>
                    </div>
                    <p className="text-xs text-slate-700 font-medium">
                      See your wish fly high into the midnight sky this New Year.
                    </p>
                    <div className="mt-2 flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-sm font-extrabold text-amber-700">From {formatPrice(startingPrice)}</span>
                      <a
                        href="#shop"
                        className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-600 to-orange-500 px-3.5 py-1.5 text-xs font-bold text-white hover:brightness-110 transition-all shadow-sm"
                      >
                        Order Pack →
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full bg-slate-900">
                  <Image
                    src="/images/product-1.png"
                    alt="Celestial sky lantern glowing with golden warmth"
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl bg-white/95 p-3.5 shadow-xl backdrop-blur-md border border-amber-200">
                    <div className="flex items-center justify-between text-[0.65rem] text-amber-800 font-bold uppercase tracking-wider mb-1.5">
                      <span className="flex items-center gap-1">
                        <Sparkles className="size-3 text-amber-600" />
                        Test Your 2027 Wish
                      </span>
                      <span className="text-emerald-700 font-bold">Free Inscription</span>
                    </div>

                    <input
                      type="text"
                      value={heroWish}
                      onChange={(e) => setHeroWish(e.target.value)}
                      placeholder="Type your personal wish here..."
                      className="w-full rounded-lg border border-amber-300 bg-amber-50/50 px-3 py-1.5 text-xs text-slate-800 font-serif italic focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />

                    <div className="mt-2 flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-xs text-slate-500 font-medium">Hand-written in gold</span>
                      <a
                        href="#shop"
                        className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-3.5 py-1 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
                      >
                        Buy Now →
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="hidden sm:flex absolute -top-3 -right-3 size-20 rounded-full bg-amber-600 text-white p-2 shadow-xl flex-col items-center justify-center text-center border-2 border-white">
              <span className="text-[0.6rem] uppercase font-bold leading-tight">100% Safe</span>
              <span className="text-xs font-black leading-tight">Eco Rice</span>
              <span className="text-[0.55rem] uppercase font-medium">Paper</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
