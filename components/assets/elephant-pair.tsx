import { cn } from '@/lib/utils'

/** Ultra-realistic transparent royal Indian baraat procession (elephants, groom on horse under chhatri, dhol drummer). */
export function ElephantPair({ className }: { className?: string }) {
  return (
    <img
      src="/artwork/royal-baraat.png"
      alt=""
      aria-hidden
      decoding="async"
      className={cn('object-contain select-none pointer-events-none', className)}
    />
  )
}
