import { cn } from '@/lib/utils'

/** Ultra-realistic transparent royal groom on a decorated white Marwari horse (varghodo). */
export function GroomOnHorse({ className }: { className?: string }) {
  return (
    <img
      src="/artwork/groom-horse.png"
      alt=""
      aria-hidden
      decoding="async"
      className={cn('object-contain select-none pointer-events-none', className)}
    />
  )
}
