import { useId } from 'react'
import { cn } from '@/lib/utils'

type Palette = 'dark' | 'cream' | 'peach'

/** Curved silk-ribbon wave divider with embossed metallic gold rim highlight. */
export function WaveDivider({ fill, className }: { fill: Palette; className?: string }) {
  const id = useId().replace(/:/g, '')
  const color = `var(--${fill})`
  return (
    <svg viewBox="0 0 480 44" preserveAspectRatio="none" aria-hidden className={cn('-mb-px block h-10 w-full', className)}>
      <defs>
        <linearGradient id={`wd-rim-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9d6d21" stopOpacity="0.4" />
          <stop offset="35%" stopColor="#fff1bf" stopOpacity="0.85" />
          <stop offset="68%" stopColor="#d9a648" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#9d6d21" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <path d="M0 44 V22 C70 4 140 2 210 16 C280 30 350 34 410 20 C445 12 465 10 480 12 V44 Z" fill={color} opacity={0.42} />
      <path d="M0 44 V28 C60 14 130 10 200 22 C270 34 340 38 400 26 C440 18 462 18 480 20 V44 Z" fill={color} />
      <path d="M0 28 C60 14 130 10 200 22 C270 34 340 38 400 26 C440 18 462 18 480 20" fill="none" stroke={`url(#wd-rim-${id})`} strokeWidth={1.6} />
    </svg>
  )
}
