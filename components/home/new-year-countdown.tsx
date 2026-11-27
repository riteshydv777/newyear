'use client';

import { useEffect, useState } from 'react';
import { getNextNewYearDay, getRemainingTime } from '@/lib/countdown';

const units = ['days', 'hours', 'minutes', 'seconds'] as const;

export function NewYearCountdown() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!now) {
    return <p className="sr-only">Countdown to New Year loading</p>;
  }

  const remaining = getRemainingTime(getNextNewYearDay(now), now);
  const summary = units.map((unit) => `${remaining[unit]} ${unit}`).join(', ');

  return (
    <div className="flex flex-col gap-4">
      <p className="sr-only" aria-live="off">
        Time until New Year: {summary}
      </p>
      <dl aria-hidden="true" className="grid grid-cols-4 gap-3 sm:gap-6 text-center">
        {units.map((unit) => (
          <div
            key={unit}
            className="flex flex-col items-center justify-center rounded-2xl border border-amber-200/80 bg-white/95 p-4 sm:p-6 shadow-md backdrop-blur-md"
          >
            <dt className="sr-only">{unit}</dt>
            <dd className="font-serif text-3xl sm:text-5xl font-extrabold tabular-nums text-slate-900">
              {String(remaining[unit]).padStart(2, '0')}
            </dd>
            <span className="text-[0.65rem] sm:text-xs font-bold tracking-widest text-amber-800 uppercase mt-1">
              {unit}
            </span>
          </div>
        ))}
      </dl>
    </div>
  );
}
