'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Play, Pause, Volume2, VolumeX, Sparkles, Flame, ShieldCheck, ArrowRight } from 'lucide-react';

export function LanternVideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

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
    <section id="video-showcase" className="bg-white py-20 lg:py-28 border-b border-slate-200 overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-4 py-1 text-xs font-bold text-amber-900 mb-3 shadow-sm">
            <Sparkles className="size-3.5 text-amber-600 animate-spin" />
            Live Celestial Flight Experience
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Witness Thousands of Wishes{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
              Ascending Into The Stars
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            This is what midnight feels like. Watch hundreds of illuminated sky lanterns rise in unison into the night sky — an unforgettable moment of collective hope, healing, and joy.
          </p>
        </div>

        {/* Video Player Container */}
        <div className="relative mx-auto max-w-4xl rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-300/80 bg-slate-950 group">
          {/* Ambient Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 via-orange-500/30 to-amber-500/20 rounded-3xl blur-xl -z-10 opacity-70" />

          {/* HTML5 Video */}
          <div className="relative aspect-[16/9] w-full bg-slate-950 flex items-center justify-center">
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
              Your browser does not support the video tag.
            </video>

            {/* Overlay Gradient on top and bottom for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/30 pointer-events-none" />

            {/* Top Pill on Video */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 rounded-full bg-slate-900/85 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-white border border-white/20 flex items-center gap-2 shadow-lg">
              <span className="size-2 rounded-full bg-red-500 animate-ping" />
              <span>Mass Lantern Flight Festival</span>
            </div>

            {/* Video Interactive Controls */}
            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2 z-20">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="flex size-10 items-center justify-center rounded-full bg-white/90 text-slate-900 hover:bg-white hover:scale-105 transition-all shadow-md"
              >
                {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="flex size-10 items-center justify-center rounded-full bg-white/90 text-slate-900 hover:bg-white hover:scale-105 transition-all shadow-md"
              >
                {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>

            {/* Bottom Caption on Video */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 max-w-sm text-white pointer-events-none">
              <p className="text-xs sm:text-sm font-bold drop-shadow-md">
                ✨ 100% Biodegradable & Wire-Free Bamboo
              </p>
              <p className="text-[0.7rem] sm:text-xs text-white/80 drop-shadow-sm">
                Safe 10-14 min peaceful flight over cloud level
              </p>
            </div>
          </div>
        </div>

        {/* Video CTA Strip */}
        <div className="mt-10 rounded-2xl bg-[#FAF8F5] border border-amber-200/80 p-6 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-base sm:text-lg font-bold text-slate-900">
              Ready to send your wish into the midnight sky?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Each lantern edition includes free hand-inscribed golden calligraphy and guaranteed delivery before Dec 31.
            </p>
          </div>

          <a
            href="#shop"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all shrink-0"
          >
            <Flame className="size-4 fill-white" />
            <span>⚡ BUY SKY LANTERN (FROM ₹1,499)</span>
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
