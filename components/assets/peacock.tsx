import { cn } from '@/lib/utils'

type PeacockProps = {
  className?: string
}

/** Ultra-realistic transparent royal peacock facing right. Mirror with `-scale-x-100` to face left. */
export function Peacock({ className }: PeacockProps) {
  return (
    <img
      src="/artwork/royal-peacock.png"
      alt=""
      aria-hidden
      decoding="async"
      className={cn('object-contain select-none pointer-events-none', className)}
    />
  )
}

/** Two ultra-realistic transparent royal peacocks facing each other. */
export function PeacockPair({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('flex items-center justify-center gap-3', className)}>
      <Peacock className="h-full w-auto flex-1" />
      <Peacock className="h-full w-auto flex-1 -scale-x-100" />
    </div>
  )
}
