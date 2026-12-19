import { cn } from '@/lib/utils'

/** Ultra-realistic transparent royal wedding mandap with marigold garlands and glowing sacred fire. */
export function Mandap({ className }: { className?: string }) {
  return (
    <img
      src="/artwork/wedding-mandap.png"
      alt=""
      aria-hidden
      decoding="async"
      className={cn('object-contain select-none pointer-events-none', className)}
    />
  )
}
