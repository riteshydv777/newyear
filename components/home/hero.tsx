'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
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
  Compass,
  CheckCircle2,
} from 'lucide-react';

export function Hero() {
  const [activeTab, setActiveTab] = useState<'video' | 'preview'>('video');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [heroWish, setHeroWish] = useState('May 2027 bring peace, abundance, and joy.');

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
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-amber-50/70 via-white to-[#FBFAF8] pt-10 pb-16 md:pt-16 md:pb-20">
      {/* Subtle ambient lighting */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-r from-amber-200/35 via-orange-100/40 to-amber-200/35 blur-3xl -z-10 rounded-full pointer-events-none" />

      {/* Floating Animated Lanterns & Rising Embers in background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[6%] top-[12%] w-16 h-24 rounded-full bg-gradient-to-t from-amber-500/30 via-amber-300/20 to-transparent blur-sm animate-[floatLantern_7s_ease-in-out_infinite]" />
        <div className="absolute left-[5%] top-[28%] w-12 h-20 rounded-full bg-gradient-to-t from-amber-500/25 via-amber-300/15 to-transparent blur-sm animate-[floatLantern_9s_ease-in-out_infinite_1.5s]" />
        <div className="absolute right-[25%] top-[45%] w-10 h-16 rounded-full bg-gradient-to-t from-amber-500/20 via-orange-300/10 to-transparent blur-sm animate-[floatLantern_8s_ease-in-out_infinite_3s]" />
        
        {/* Animated glowing sparks / embers */}
        <div className="absolute left-[15%] bottom-[10%] size-2 rounded-full bg-amber-400 blur-[1px] animate-[emberRise_4s_ease-in_infinite]" />
        <div className="absolute left-[30%] bottom-[15%] size-1.5 rounded-full bg-orange-400 blur-[1px] animate-[emberRise_5s_ease-in_infinite_1s]" />
        <div className="absolute right-[20%] bottom-[8%] size-2.5 rounded-full bg-amber-400 blur-[1px] animate-[emberRise_4.5s_ease-in_infinite_2s]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Copy, Trust Signals & Direct CTAs */}
          <div className="lg:col-span-7 space-y-5">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100/70 px-4 py-1.5 shadow-xs"
            >
              <span className="flex size-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-extrabold text-amber-900 tracking-wide uppercase">
                New Year 2027 Celebration Batch • In Stock
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.9rem] font-bold leading-[1.12] text-slate-900 tracking-tight"
            >
              One Night. A Thousand Dreams.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700">
                Release Your Wish.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl"
            >
              India’s certified 100% biodegradable celestial sky lanterns. Hand-crafted from organic curved bamboo and DIN 4102-B1 fire-retardant paper. Inscribe your deepest wish for 2027 and watch it ascend into the midnight sky.
            </motion.p>

            {/* Trust highlights checklist */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1 text-xs font-semibold text-slate-700"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
                <span>100% Wire-Free Bamboo</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="size-4 text-amber-600 shrink-0" />
                <span>Pre-Dec 31 Delivery Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-amber-600 shrink-0" />
                <span>Free Gold Wish Inscription</span>
              </div>
            </motion.div>

            {/* DIRECT ACTION BUTTONS (NO SCROLL DELAY) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-3"
            >
              <a
                href="#shop"
                className="group relative flex h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 px-7 text-sm font-bold tracking-wider text-white shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all"
              >
                <Flame className="size-4 fill-white animate-pulse" />
                <span>⚡ BUY YOUR SKY LANTERN NOW</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#safety-compliance"
                className="flex h-13 items-center justify-center gap-2 rounded-full border-2 border-slate-300 bg-white px-6 text-xs font-bold text-slate-800 hover:border-amber-500 hover:text-amber-800 hover:bg-amber-50/50 shadow-xs transition-all"
              >
                <ShieldCheck className="size-4 text-emerald-600" />
                <span>Is It Legal? Safety Guide</span>
              </a>
            </motion.div>

            {/* Social proof strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-3.5 pt-3 border-t border-slate-200/90"
            >
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3.5 fill-amber-400 text-amber-500" />
                ))}
              </div>
              <p className="text-xs text-slate-600 font-medium">
                <strong className="text-slate-900 font-bold">4.9/5 Rating</strong> • 18,400+ Certified Safe Wishes Released Across India
              </p>
            </motion.div>
          </div>

          {/* Right Column: Interactive Video & Wish Switcher (INSTANT ENGAGEMENT) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Tab Controls directly above media */}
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
                <span>🎥 Festival Video</span>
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
                <span>✨ Wish Preview</span>
              </button>
            </div>

            {/* Media Box */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-950 group">
              {activeTab === 'video' ? (
                /* LIVE VIDEO PLAYER DIRECTLY IN HERO */
                <div className="relative w-full h-full bg-slate-950 flex items-center justify-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    poster="/images/hero-sky.png"
                    className="w-full h-full object-cover"
                  >
                    <source src="/videos/sky-lanterns.webm" type="video/webm" />
                    <source src="/videos/sky-lanterns.mp4" type="video/mp4" />
                  </video>

                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/40 pointer-events-none" />

                  {/* Video Live Badge */}
                  <div className="absolute top-4 left-4 rounded-full bg-slate-900/80 backdrop-blur-md px-3 py-1 text-[0.7rem] font-bold text-white border border-white/20 flex items-center gap-2">
                    <span className="size-2 rounded-full bg-red-500 animate-ping" />
                    <span>Live Sky Lantern Flight</span>
                  </div>

                  {/* Audio & Play Controls */}
                  <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Toggle play video"
                      className="size-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center hover:bg-white transition-transform hover:scale-110 shadow-sm"
                    >
                      {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5 ml-0.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label="Toggle mute"
                      className="size-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center hover:bg-white transition-transform hover:scale-110 shadow-sm"
                    >
                      {isMuted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
                    </button>
                  </div>

                  {/* Bottom Video Floating Action Box */}
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur-md border border-amber-200">
                    <div className="flex items-center justify-between text-[0.68rem] text-amber-800 font-bold uppercase tracking-wider mb-1">
                      <span className="flex items-center gap-1">
                        <Flame className="size-3 text-orange-600 fill-orange-500 animate-pulse" />
                        Hundreds Of Wishes Ascending
                      </span>
                      <span className="text-emerald-700 font-extrabold">In Stock</span>
                    </div>
                    <p className="text-xs text-slate-700 font-medium">
                      See your wish fly high into the midnight sky this New Year.
                    </p>
                    <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-sm font-extrabold text-amber-700">From ₹1,499</span>
                      <a
                        href="#shop"
                        className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-600 to-orange-500 px-4 py-1.5 text-xs font-bold text-white hover:brightness-110 transition-all shadow-sm"
                      >
                        ⚡ Order Pack →
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                /* INTERACTIVE WISH PREVIEW TAB */
                <div className="relative w-full h-full bg-slate-900">
                  <Image
                    src="/images/product-1.png"
                    alt="Celestial sky lantern glowing with golden warmth"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                  {/* Inscribed wish interactive test */}
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur-md border border-amber-200">
                    <div className="flex items-center justify-between text-[0.68rem] text-amber-800 font-bold uppercase tracking-wider mb-1.5">
                      <span className="flex items-center gap-1">
                        <Sparkles className="size-3 text-amber-600 animate-spin" />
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

                    <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-xs text-slate-500 font-medium">Hand-written in gold</span>
                      <a
                        href="#shop"
                        className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-3.5 py-1 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
                      >
                        Buy This Now →
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Floating Trust Stamp */}
            <div className="absolute -top-3 -right-3 size-20 rounded-full bg-amber-600 text-white p-2 shadow-xl flex flex-col items-center justify-center text-center animate-[floatLantern_5s_ease-in-out_infinite] border-2 border-white">
              <span className="text-[0.6rem] uppercase font-bold leading-tight">100% Safe</span>
              <span className="text-xs font-black leading-tight">Eco Rice</span>
              <span className="text-[0.55rem] uppercase font-medium">Paper</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
