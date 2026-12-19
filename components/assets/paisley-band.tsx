'use client'

import { useId } from 'react'

/** Repeating embossed gold kairi (paisley) brocade band with metallic gradient sheen. */
export function PaisleyBand({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} aria-hidden preserveAspectRatio="none">
      <defs>
        <linearGradient id={`pb-bg-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8f611c" stopOpacity="0.24" />
          <stop offset="50%" stopColor="#f6df9d" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#8f611c" stopOpacity="0.24" />
        </linearGradient>
        <pattern id={`kairi-${id}`} width={28} height={28} patternUnits="userSpaceOnUse">
          <g fill="none" strokeLinecap="round">
            <path
              d="M8.6 21.6 C2.6 18.6 3.6 8.6 10.6 6.6 C17.6 4.6 22.6 11.6 17.6 16.6 C14.6 19.6 10.6 17.6 11.6 14.6 C12.6 12.6 15.6 12.6 15.6 14.6"
              stroke="#3b2306"
              strokeWidth={1.3}
              opacity={0.28}
            />
            <path
              d="M8 21 C2 18 3 8 10 6 C17 4 22 11 17 16 C14 19 10 17 11 14 C12 12 15 12 15 14"
              stroke="currentColor"
              strokeWidth={1.3}
            />
            <circle cx={21} cy={22} r={1.6} fill="currentColor" stroke="none" />
            <circle cx={22} cy={5} r={1.2} fill="#fff3c7" stroke="none" opacity={0.85} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#pb-bg-${id})`} />
      <rect width="100%" height="100%" fill={`url(#kairi-${id})`} />
    </svg>
  )
}
