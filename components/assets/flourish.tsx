import { useId } from 'react'

/** Beveled metallic gold filigree divider with diamond center gem. */
export function Flourish({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 76 18" className={className} aria-hidden>
      <defs>
        <linearGradient id={`fl-gold-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e6c27a" stopOpacity="0" />
          <stop offset="28%" stopColor="#d9a648" />
          <stop offset="50%" stopColor="#fff4cf" />
          <stop offset="72%" stopColor="#d9a648" />
          <stop offset="100%" stopColor="#e6c27a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M2 9 H25 M51 9 H74" stroke={`url(#fl-gold-${id})`} strokeWidth={1.6} strokeLinecap="round" />
      <path d="M24 9 C26.5 3.5 31 3.5 31 9 M52 9 C49.5 3.5 45 3.5 45 9" fill="none" stroke={`url(#fl-gold-${id})`} strokeWidth={1.2} strokeLinecap="round" />
      <path d="M38 2.2 L45 9 L38 15.8 L31 9 Z" fill={`url(#fl-gold-${id})`} stroke="#7a5116" strokeWidth={0.5} />
      <circle cx={38} cy={9} r={1.8} fill="#ffffff" opacity={0.9} />
    </svg>
  )
}
