import { cn } from '@/lib/utils'

type ArtProps = { className?: string }

/** Ultra-realistic transparent antique gold Ganesh artwork inside an ornate jharokha arch. */
export function GaneshSilhouette({ className }: ArtProps) {
  return (
    <img
      src="/artwork/ganesh-jharokha.png"
      alt=""
      aria-hidden
      decoding="async"
      className={cn('object-contain select-none pointer-events-none', className)}
    />
  )
}

/** Ultra-realistic transparent antique gold Ganesh artwork inside an ornate jharokha arch. */
export function JharokhaGanesh({ className }: ArtProps) {
  return (
    <img
      src="/artwork/ganesh-jharokha.png"
      alt=""
      aria-hidden
      decoding="async"
      className={cn('object-contain select-none pointer-events-none', className)}
    />
  )
}
