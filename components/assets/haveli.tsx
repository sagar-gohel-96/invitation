import { cn } from '@/lib/utils'

/** Ultra-realistic transparent royal Gujarati haveli with marigold garlands and glowing brass diyas. */
export function Haveli({ className }: { className?: string }) {
  return (
    <img
      src="/artwork/royal-haveli.png"
      alt=""
      aria-hidden
      decoding="async"
      className={cn('object-contain select-none pointer-events-none', className)}
    />
  )
}
