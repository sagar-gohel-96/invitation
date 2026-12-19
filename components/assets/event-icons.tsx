import { useId } from 'react'

type SvgProps = { className?: string }

/** Hammered brass bowl overflowing with golden turmeric paste and mango leaf. */
export function HaldiBowl({ className }: SvgProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={`hb-bowl-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5e3b0f" />
          <stop offset="22%" stopColor="#c99238" />
          <stop offset="40%" stopColor="#fae4a6" />
          <stop offset="68%" stopColor="#b98128" />
          <stop offset="100%" stopColor="#4f310c" />
        </linearGradient>
        <radialGradient id={`hb-haldi-${id}`} cx="45%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#ffe156" />
          <stop offset="55%" stopColor="#f2a900" />
          <stop offset="100%" stopColor="#b86b00" />
        </radialGradient>
        <linearGradient id={`hb-leaf-${id}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1d5b3e" />
          <stop offset="55%" stopColor="#3c8d5e" />
          <stop offset="100%" stopColor="#6eb67d" />
        </linearGradient>
      </defs>

      <ellipse cx={32} cy={58} rx={18} ry={2.8} fill="#081411" opacity={0.35} />

      {/* Mango leaf garnish */}
      <path d="M36 28 C40 14 52 10 58 14 C52 22 44 27 36 28 Z" fill={`url(#hb-leaf-${id})`} stroke="#143c29" strokeWidth={0.5} />
      <path d="M38 27 Q47 20 56 15" fill="none" stroke="#a6d99a" strokeWidth={0.7} opacity={0.75} />

      {/* Mounded turmeric paste */}
      <path d="M13 33 C18 21 46 21 51 33 Z" fill={`url(#hb-haldi-${id})`} />
      {/* Rose petal accents */}
      <circle cx={24} cy={28} r={2.2} fill="#f2a7b5" />
      <circle cx={33} cy={24.5} r={2.5} fill="#e87e96" />
      <circle cx={40} cy={28.5} r={1.8} fill="#ffd166" />

      {/* Brass pedestal & bowl */}
      <path d="M23 53 L21 58 H43 L41 53 Z" fill={`url(#hb-bowl-${id})`} />
      <path
        d="M9 32 H55 C54 46 44 54 32 54 C20 54 10 46 9 32 Z"
        fill={`url(#hb-bowl-${id})`}
        stroke="#52330d"
        strokeWidth={0.6}
      />
      <ellipse cx={32} cy={32.5} rx={23} ry={3.8} fill={`url(#hb-bowl-${id})`} stroke="#fff2c2" strokeWidth={0.5} />
      <ellipse cx={32} cy={32.2} rx={19.5} ry={2.4} fill={`url(#hb-haldi-${id})`} opacity={0.9} />
      <path d="M16 40 C24 46 40 46 48 40" fill="none" stroke="#fff3c7" strokeWidth={0.8} opacity={0.55} />
    </svg>
  )
}

/** Realistic crossed lacquered dandiya sticks with metallic gold bands and silk tassels. */
export function Dandiya({ className }: SvgProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={`dn-stick1-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8a2a43" />
          <stop offset="40%" stopColor="#f2a7b5" />
          <stop offset="70%" stopColor="#c4516e" />
          <stop offset="100%" stopColor="#5e1b2d" />
        </linearGradient>
        <linearGradient id={`dn-stick2-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6b4512" />
          <stop offset="40%" stopColor="#fae3a2" />
          <stop offset="75%" stopColor="#c9933a" />
          <stop offset="100%" stopColor="#4f310c" />
        </linearGradient>
      </defs>

      {/* Stick 1 (back) */}
      <g transform="rotate(42 32 32)">
        <rect x={28.5} y={6} width={7} height={52} rx={3.5} fill={`url(#dn-stick1-${id})`} stroke="#4c1524" strokeWidth={0.5} />
        <rect x={28.5} y={14} width={7} height={3.5} fill={`url(#dn-stick2-${id})`} />
        <rect x={28.5} y={44} width={7} height={3.5} fill={`url(#dn-stick2-${id})`} />
        <circle cx={32} cy={30} r={2} fill="#fff3c7" />
        <circle cx={32} cy={59.5} r={3.5} fill={`url(#dn-stick2-${id})`} />
      </g>

      {/* Stick 2 (front) */}
      <g transform="rotate(-42 32 32)">
        <rect x={28.5} y={6} width={7} height={52} rx={3.5} fill={`url(#dn-stick2-${id})`} stroke="#52330d" strokeWidth={0.5} />
        <rect x={28.5} y={15} width={7} height={4} fill={`url(#dn-stick1-${id})`} />
        <rect x={28.5} y={43} width={7} height={4} fill={`url(#dn-stick1-${id})`} />
        <path d="M32 27 L34.8 31 L32 35 L29.2 31 Z" fill="#fff7db" opacity={0.9} />
        <circle cx={32} cy={59.5} r={3.5} fill={`url(#dn-stick1-${id})`} />
      </g>

      {/* Impact sparkle at center */}
      <path d="M32 20 L33.5 25 L38 26 L33.5 27 L32 32 L30.5 27 L26 26 L30.5 25 Z" fill="#fff7d1" opacity={0.8} />
    </svg>
  )
}

/** Realistic carved wooden dhol drum with stretched parchment heads, braided lacing, and brass rings. */
export function Dhol({ className }: SvgProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={`dh-wood-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6c3a16" />
          <stop offset="28%" stopColor="#c97d3b" />
          <stop offset="52%" stopColor="#a05a22" />
          <stop offset="85%" stopColor="#5c2f10" />
          <stop offset="100%" stopColor="#3b1d08" />
        </linearGradient>
        <linearGradient id={`dh-head-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff9eb" />
          <stop offset="65%" stopColor="#e5cfa0" />
          <stop offset="100%" stopColor="#b59763" />
        </linearGradient>
        <linearGradient id={`dh-gold-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff3c7" />
          <stop offset="50%" stopColor="#d9a145" />
          <stop offset="100%" stopColor="#7a5116" />
        </linearGradient>
      </defs>

      <ellipse cx={32} cy={56} rx={22} ry={2.8} fill="#081411" opacity={0.35} />

      {/* Hanging strap */}
      <path d="M16 17 C20 5 44 5 48 17" fill="none" stroke="#f2a7b5" strokeWidth={2.4} strokeLinecap="round" />

      {/* Barrel body */}
      <path
        d="M14 16 C22 13 42 13 50 16 V48 C42 51 22 51 14 48 Z"
        fill={`url(#dh-wood-${id})`}
        stroke="#3b1d08"
        strokeWidth={0.6}
      />
      {/* Wood highlight sheen */}
      <path d="M16 20 C24 18 40 18 48 20 V26 C40 24 24 24 16 26 Z" fill="#fff0c8" opacity={0.2} />

      {/* Zig-zag braided tension ropes */}
      <path
        d="M16 16 L21 48 L26 15 L32 49 L38 15 L43 48 L48 16"
        fill="none"
        stroke="#f8e6b8"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 32 H47"
        fill="none"
        stroke="#f2a7b5"
        strokeWidth={1.5}
        strokeDasharray="3 2"
      />

      {/* Left & right parchment heads with brass rims */}
      <ellipse cx={14} cy={32} rx={6.5} ry={16.5} fill={`url(#dh-head-${id})`} stroke={`url(#dh-gold-${id})`} strokeWidth={2.4} />
      <ellipse cx={14} cy={32} rx={3} ry={8} fill="#7a5116" opacity={0.18} />
      <ellipse cx={50} cy={32} rx={6.5} ry={16.5} fill={`url(#dh-head-${id})`} stroke={`url(#dh-gold-${id})`} strokeWidth={2.4} />
      <ellipse cx={50} cy={32} rx={3} ry={8} fill="#3d2712" opacity={0.35} />
    </svg>
  )
}

/** Realistic beveled interlocking gold wedding bands with faceted sparkling diamond. */
export function WeddingRings({ className }: SvgProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={`wr-gold-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff7d4" />
          <stop offset="30%" stopColor="#f2c968" />
          <stop offset="65%" stopColor="#b88127" />
          <stop offset="100%" stopColor="#fae39d" />
        </linearGradient>
        <linearGradient id={`wr-gem-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#f7ccd6" />
          <stop offset="75%" stopColor="#e69cb0" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>

      <ellipse cx={32} cy={55} rx={22} ry={2.8} fill="#081411" opacity={0.3} />

      {/* Left beveled gold ring */}
      <circle cx={24} cy={38} r={14} fill="none" stroke="#5a3910" strokeWidth={5.2} />
      <circle cx={24} cy={38} r={14} fill="none" stroke={`url(#wr-gold-${id})`} strokeWidth={4} />
      <circle cx={24} cy={38} r={14} fill="none" stroke="#fff8dc" strokeWidth={0.9} opacity={0.75} />

      {/* Right beveled gold ring */}
      <circle cx={40} cy={38} r={14} fill="none" stroke="#5a3910" strokeWidth={5.2} />
      <circle cx={40} cy={38} r={14} fill="none" stroke={`url(#wr-gold-${id})`} strokeWidth={4} />
      <circle cx={40} cy={38} r={14} fill="none" stroke="#fff8dc" strokeWidth={0.9} opacity={0.75} />

      {/* Prong setting & faceted diamond solitaire */}
      <path d="M36 24 L40 16 L44 24 Z" fill={`url(#wr-gold-${id})`} />
      <polygon
        points="40,10 47,17 40,24 33,17"
        fill={`url(#wr-gem-${id})`}
        stroke="#fff8f9"
        strokeWidth={0.8}
      />
      <path d="M33 17 H47 M40 10 L37.5 17 L40 24 L42.5 17 Z" fill="none" stroke="#fff" strokeWidth={0.6} opacity={0.85} />

      {/* Sparkle rays */}
      <path d="M40 3 V6.5 M30 9 L32.5 11.5 M50 9 L47.5 11.5" stroke="#fff5cc" strokeWidth={1.3} strokeLinecap="round" />
      <circle cx={38} cy={14} r={1.3} fill="#ffffff" />
    </svg>
  )
}
