import { useId } from 'react'

const ropeY = (x: number) => 8 + 14 * (1 - ((x - 200) / 200) ** 2)

const STRANDS = Array.from({ length: 10 }, (_, i) => {
  const x = 20 + i * 40
  return { x, top: ropeY(x), beads: i % 2 === 0 ? 5 : 3 }
})

const LEAVES = Array.from({ length: 9 }, (_, i) => {
  const x = 40 + i * 40
  return { x, top: ropeY(x) }
})

/** Lush shaded marigold garland with glossy mango leaves and gold tassels. */
export function MarigoldToran({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 400 102" className={className} aria-hidden preserveAspectRatio="xMidYMin meet">
      <defs>
        <radialGradient id={`mt-flower-${id}`} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ffe57f" />
          <stop offset="48%" stopColor="#f59e0b" />
          <stop offset="85%" stopColor="#c2410c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
        <radialGradient id={`mt-flower2-${id}`} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="55%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </radialGradient>
        <linearGradient id={`mt-leaf-${id}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#14452f" />
          <stop offset="52%" stopColor="#26734d" />
          <stop offset="100%" stopColor="#48a36d" />
        </linearGradient>
        <linearGradient id={`mt-gold-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff2c2" />
          <stop offset="55%" stopColor="#d9a145" />
          <stop offset="100%" stopColor="#7a5116" />
        </linearGradient>
      </defs>

      {/* Twisted gold cord */}
      <path d="M0 8 Q200 36 400 8" fill="none" stroke={`url(#mt-gold-${id})`} strokeWidth={3} />
      <path d="M0 8 Q200 36 400 8" fill="none" stroke="#fff6d6" strokeWidth={0.9} strokeDasharray="4 4" opacity={0.75} />

      {/* Glossy mango leaves */}
      {LEAVES.map(({ x, top }) => (
        <g key={`leaf-${x}`}>
          <path
            d={`M${x} ${top} C${x - 8} ${top + 8} ${x - 6} ${top + 20} ${x} ${top + 27} C${x + 6} ${top + 20} ${x + 8} ${top + 8} ${x} ${top} Z`}
            fill={`url(#mt-leaf-${id})`}
            stroke="#e6c27a"
            strokeWidth={0.5}
          />
          <line x1={x} y1={top + 2} x2={x} y2={top + 24} stroke="#9ed8a9" strokeWidth={0.6} opacity={0.65} />
        </g>
      ))}

      {/* Layered marigold flower strands & gold tassels */}
      {STRANDS.map(({ x, top, beads }) => (
        <g key={`strand-${x}`}>
          <path d={`M${x} ${top} V${top + beads * 11.5}`} stroke="#c9933a" strokeWidth={1.2} />
          {Array.from({ length: beads }, (_, b) => {
            const cy = top + 6 + b * 11.5
            const isAlt = b % 2 === 1
            return (
              <g key={b}>
                <circle cx={x} cy={cy} r={6.1} fill={isAlt ? `url(#mt-flower2-${id})` : `url(#mt-flower-${id})`} />
                <circle cx={x} cy={cy} r={3.4} fill="none" stroke="#fff7d1" strokeWidth={0.7} strokeDasharray="1.8 1.5" opacity={0.75} />
                <circle cx={x} cy={cy} r={1.2} fill="#7c2d12" opacity={0.45} />
              </g>
            )
          })}
          <path
            d={`M${x - 3} ${top + beads * 11.5 + 1.5} L${x} ${top + beads * 11.5 + 9.5} L${x + 3} ${top + beads * 11.5 + 1.5} Z`}
            fill={`url(#mt-gold-${id})`}
          />
          <circle cx={x} cy={top + beads * 11.5 + 1.5} r={1.8} fill="#f2a7b5" />
        </g>
      ))}
    </svg>
  )
}
