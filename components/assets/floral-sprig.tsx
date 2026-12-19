import { useId } from 'react'

/** Delicate botanical rose & leaf sprig tinted with the active theme's petal, gold, and heading tones. */
export function FloralSprig({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 34" fill="none" className={className} aria-hidden>
      <defs>
        <radialGradient id={`fs-bloom-${id}`} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fff7f9" />
          <stop offset="55%" stopColor="var(--petal)" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.85" />
        </radialGradient>
      </defs>

      {/* Curved gold stem */}
      <path
        d="M5 25 C18 23 32 19 52 13"
        stroke="var(--accent)"
        strokeWidth={1.1}
        strokeLinecap="round"
        strokeOpacity={0.8}
      />

      {/* Leaves */}
      <path
        d="M17 22 C13 15 18 10 24 14 C23 19 20 22 17 22 Z"
        fill="var(--heading)"
        fillOpacity={0.22}
        stroke="var(--heading)"
        strokeOpacity={0.45}
        strokeWidth={0.8}
      />
      <path
        d="M27 20 C27 27 34 29 38 24 C35 20 31 19 27 20 Z"
        fill="var(--heading)"
        fillOpacity={0.2}
        stroke="var(--heading)"
        strokeOpacity={0.42}
        strokeWidth={0.8}
      />
      <path
        d="M35 16 C32 9 37 5 42 9 C41 13 38 16 35 16 Z"
        fill="var(--heading)"
        fillOpacity={0.22}
        stroke="var(--heading)"
        strokeOpacity={0.45}
        strokeWidth={0.8}
      />

      {/* Main layered blossom */}
      <g transform="translate(48 13)">
        <circle cx={0} cy={-5.5} r={4.5} fill={`url(#fs-bloom-${id})`} fillOpacity={0.88} />
        <circle cx={5.2} cy={-1.8} r={4.5} fill={`url(#fs-bloom-${id})`} fillOpacity={0.88} />
        <circle cx={3.2} cy={4.5} r={4.5} fill={`url(#fs-bloom-${id})`} fillOpacity={0.88} />
        <circle cx={-3.2} cy={4.5} r={4.5} fill={`url(#fs-bloom-${id})`} fillOpacity={0.88} />
        <circle cx={-5.2} cy={-1.8} r={4.5} fill={`url(#fs-bloom-${id})`} fillOpacity={0.88} />
        <circle cx={0} cy={0} r={3.2} fill="var(--accent)" />
        <circle cx={0} cy={0} r={1.3} fill="#fffdf7" />
      </g>

      {/* Tiny side bud */}
      <circle cx={10} cy={19} r={2.2} fill="var(--petal)" fillOpacity={0.85} />
      <circle cx={58} cy={6} r={1.5} fill="var(--accent)" fillOpacity={0.75} />
    </svg>
  )
}

