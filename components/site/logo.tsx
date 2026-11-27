import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-3 text-ivory', className)}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 text-gold" fill="currentColor">
        <path d="M12 1.5l2.4 7.1h7.5l-6 4.4 2.3 7.2L12 15.9l-6.2 4.3 2.3-7.2-6-4.4h7.5z" />
      </svg>
      <span className="font-serif text-sm tracking-[0.28em] uppercase">MAKE YOUR WISH</span>
    </span>
  )
}
