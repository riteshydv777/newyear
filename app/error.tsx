'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home, AlertTriangle } from 'lucide-react';

export default function GlobalPageError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Recovered from runtime boundary:', error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#FAF8F5] px-4 py-16">
      <div className="max-w-md w-full rounded-3xl border border-amber-200 bg-white p-8 text-center shadow-xl space-y-5">
        <div className="mx-auto size-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
          <AlertTriangle className="size-7" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Something briefly paused</h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          High traffic or a momentary hiccup interrupted this view. Your cart and wishes are safe.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-xs font-bold text-white uppercase tracking-wider hover:bg-amber-700 transition-colors"
          >
            <RefreshCw className="size-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Home className="size-4" />
            <span>Back Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
