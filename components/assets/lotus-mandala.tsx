import { useId } from 'react'

const PETALS = Array.from({ length: 8 }, (_, i) => i * 45)

/** Richly shaded golden lotus mandala with metallic foil gradients and luminous center gem. */
export function LotusMandala({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden>
      <defs>
        <linearGradient id={`lm-petal-${id}`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#6f4812" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#e6c27a" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fff4cf" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`lm-inner-${id}`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#8d5c1a" stopOpacity="0.5" />
          <stop offset="65%" stopColor="#f2a7b5" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fff3d1" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`lm-core-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff9df" />
          <stop offset="55%" stopColor="#e6c27a" />
          <stop offset="100%" stopColor="#7a5015" />
        </radialGradient>
      </defs>

      <circle r={96} fill="none" stroke={`url(#lm-petal-${id})`} strokeWidth={1.6} />
      <circle r={90} fill="none" stroke="#fff2c2" strokeWidth={0.9} strokeDasharray="2 5" opacity={0.8} />

      {PETALS.map((deg) => (
        <path
          key={`o-${deg}`}
          transform={`rotate(${deg})`}
          d="M0 -22 C20 -42 16 -72 0 -88 C-16 -72 -20 -42 0 -22 Z"
          fill={`url(#lm-petal-${id})`}
          fillOpacity={0.28}
          stroke={`url(#lm-petal-${id})`}
          strokeWidth={1.2}
        />
      ))}
      {PETALS.map((deg) => (
        <path
          key={`i-${deg}`}
          transform={`rotate(${deg + 22.5})`}
          d="M0 -22 C12 -36 10 -54 0 -64 C-10 -54 -12 -36 0 -22 Z"
          fill={`url(#lm-inner-${id})`}
          fillOpacity={0.32}
          stroke={`url(#lm-petal-${id})`}
          strokeWidth={1}
        />
      ))}
      {PETALS.map((deg) => (
        <circle key={`d-${deg}`} transform={`rotate(${deg})`} cx={0} cy={-76} r={2.4} fill={`url(#lm-core-${id})`} />
      ))}

      <circle r={22} fill={`url(#lm-core-${id})`} fillOpacity={0.25} stroke={`url(#lm-petal-${id})`} strokeWidth={1.4} />
      <circle r={14} fill="none" stroke="#fff3c7" strokeWidth={0.9} strokeDasharray="3 3" />
      <circle r={5} fill={`url(#lm-core-${id})`} />
    </svg>
  )
}
