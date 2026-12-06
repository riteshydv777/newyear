'use client';

import { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, Flame, ArrowRight } from 'lucide-react';

export function LanternVideoShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Lazy-load and play only when scrolled into viewport to keep initial page load ultra-fast
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (videoRef.current && videoRef.current.paused) {
            videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
          }
        } else if (videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section
      id="video-showcase"
      ref={containerRef}
      className="bg-white py-14 sm:py-20 lg:py-24 border-b border-slate-200 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-4 py-1 text-xs font-bold text-amber-900 mb-3 shadow-sm">
            <Sparkles className="size-3.5 text-amber-600" />
            Live Celestial Flight Experience
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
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
          <div className="relative aspect-[16/9] w-full bg-slate-950 flex items-center justify-center">
            <video
              ref={videoRef}
              loop
              muted={isMuted}
              playsInline
              preload="none"
              poster="/images/hero-sky.png"
              className="w-full h-full object-cover"
            >
              {isVisible && (
                <>
                  <source src="/videos/sky-lanterns.mp4" type="video/mp4" />
                  <source src="/videos/sky-lanterns.webm" type="video/webm" />
                </>
              )}
            </video>

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/30 pointer-events-none" />

            <div className="absolute top-3 left-3 sm:top-5 sm:left-5 rounded-full bg-slate-900/85 backdrop-blur-md px-3 py-1 text-[0.7rem] sm:text-xs font-semibold text-white border border-white/20 flex items-center gap-2 shadow-lg">
              <span className="size-2 rounded-full bg-red-500 animate-pulse" />
              <span>Mass Lantern Flight Festival</span>
            </div>

            <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 flex items-center gap-2 z-20">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="flex size-9 sm:size-10 items-center justify-center rounded-full bg-white/90 text-slate-900 hover:bg-white hover:scale-105 transition-all shadow-md"
              >
                {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="flex size-9 sm:size-10 items-center justify-center rounded-full bg-white/90 text-slate-900 hover:bg-white hover:scale-105 transition-all shadow-md"
              >
                {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>

            <div className="hidden sm:block absolute bottom-5 left-5 max-w-sm text-white pointer-events-none">
              <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">New Year&apos;s Eve Magic</p>
              <p className="text-sm font-semibold mt-0.5 leading-snug">
                Write your wish, light the organic beeswax fuel cell, and watch your dream fly free.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href="#shop"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 px-8 py-3.5 text-xs sm:text-sm font-bold text-white shadow-xl shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all"
          >
            <Flame className="size-4 fill-white" />
            <span>Reserve Your Sky Lantern Pack</span>
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
