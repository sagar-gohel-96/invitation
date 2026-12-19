import { useId } from 'react'

/** Polished brass diya with seamless wick-to-flame contact, hammered rim, and soft ambient glow. */
export function BrassDiya({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 84 96" className={className} aria-hidden>
      <defs>
        <radialGradient id={`dy-glow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff5c2" stopOpacity="0.72" />
          <stop offset="38%" stopColor="#f5be4f" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#e6c27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`dy-flame-o-${id}`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#d95414" />
          <stop offset="32%" stopColor="#f59824" />
          <stop offset="76%" stopColor="#ffdb6e" />
          <stop offset="100%" stopColor="#fffbe0" />
        </linearGradient>
        <linearGradient id={`dy-flame-i-${id}`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#ffae2b" />
          <stop offset="50%" stopColor="#fff4b5" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id={`dy-metal-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5e3c11" />
          <stop offset="18%" stopColor="#bc8832" />
          <stop offset="34%" stopColor="#fae3a4" />
          <stop offset="50%" stopColor="#d49e41" />
          <stop offset="78%" stopColor="#8e5e1c" />
          <stop offset="100%" stopColor="#4f310c" />
        </linearGradient>
        <linearGradient id={`dy-rim-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7a5117" />
          <stop offset="28%" stopColor="#fff0c4" />
          <stop offset="54%" stopColor="#c99338" />
          <stop offset="84%" stopColor="#f2d282" />
          <stop offset="100%" stopColor="#633f11" />
        </linearGradient>
        <radialGradient id={`dy-oil-${id}`} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#ffd980" stopOpacity="0.88" />
          <stop offset="52%" stopColor="#804b14" />
          <stop offset="100%" stopColor="#311a06" />
        </radialGradient>
      </defs>

      {/* Soft halo centered tightly around the flame */}
      <circle cx={42} cy={35} r={24} fill={`url(#dy-glow-${id})`} />

      {/* Ground shadow */}
      <ellipse cx={42} cy={89} rx={19} ry={3} fill="#081411" opacity={0.42} />

      {/* Pedestal base */}
      <path d="M32 79 C31 83 27 86 24 88 H60 C57 86 53 83 52 79 Z" fill={`url(#dy-metal-${id})`} />
      <rect x={22} y={86.5} width={40} height={3.5} rx={1.75} fill={`url(#dy-rim-${id})`} />
      <ellipse cx={42} cy={79.5} rx={10.5} ry={2.2} fill="#5c3a10" />

      {/* Main curved brass bowl */}
      <path
        d="M8 54 C14 54.5 22 52 42 52 C62 52 70 54.5 76 54 C72.5 69 60.5 80 42 80 C23.5 80 11.5 69 8 54 Z"
        fill={`url(#dy-metal-${id})`}
        stroke="#4f310c"
        strokeWidth={0.55}
      />

      {/* Bowl top lip & warm oil reservoir */}
      <ellipse cx={42} cy={54} rx={32.5} ry={6.8} fill={`url(#dy-rim-${id})`} />
      <ellipse cx={42} cy={54.2} rx={28} ry={4.6} fill={`url(#dy-oil-${id})`} />

      {/* Pinched oil spout */}
      <path
        d="M36 49.5 C38 47 46 47 48 49.5 C46 51.5 38 51.5 36 49.5 Z"
        fill={`url(#dy-rim-${id})`}
        stroke="#633f11"
        strokeWidth={0.4}
      />

      {/* Cotton wick rooted directly in the oil */}
      <path d="M42 54.5 C41.6 51 41.8 49 42 46" stroke="#2c1908" strokeWidth={2.2} strokeLinecap="round" />

      {/* Flickering flame seated seamlessly on the wick */}
      <g className="diya-flame">
        <path
          d="M42 12 C48.5 23 52 33 50.5 41.5 C49.4 47 46 49.5 42 49.5 C38 49.5 34.6 47 33.5 41.5 C32 33 35.5 23 42 12 Z"
          fill={`url(#dy-flame-o-${id})`}
        />
        <path
          d="M42 22 C45.5 29 47 35.5 46.2 42 C45.6 45.6 44 47.4 42 47.4 C40 47.4 38.4 45.6 37.8 42 C37 35.5 38.5 29 42 22 Z"
          fill={`url(#dy-flame-i-${id})`}
        />
        <ellipse cx={42} cy={46} rx={2.8} ry={1.6} fill="#3f62b5" opacity={0.45} />
      </g>

      {/* Ornamental embossed bands & specular reflection */}
      <path d="M15 62 C25 68 59 68 69 62" fill="none" stroke="#fff3c7" strokeWidth={0.9} opacity={0.6} />
      <path d="M19 67.5 C28 73 56 73 65 67.5" fill="none" stroke="#4f310c" strokeWidth={0.8} opacity={0.45} />
      <path d="M20 63 C25 69 31 74 34 78 C25 76 18 69 14 60 Z" fill="#fff8de" opacity={0.22} />
      {[23, 32.5, 42, 51.5, 61].map((x) => (
        <circle
          key={x}
          cx={x}
          cy={66.5 + (x === 42 ? 2.2 : x === 32.5 || x === 51.5 ? 1.4 : 0)}
          r={1.35}
          fill="#fceab8"
          opacity={0.85}
        />
      ))}
    </svg>
  )
}
