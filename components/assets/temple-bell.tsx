'use client'

import { motion } from 'framer-motion'
import { useId } from 'react'

/** Graceful hanging brass ghanta temple bell with slender chain links and soft metallic shading. */
export function TempleBell({ className, delay = 0 }: { className?: string; delay?: number }) {
  const id = useId().replace(/:/g, '')
  return (
    <motion.svg
      viewBox="0 0 48 104"
      className={className}
      aria-hidden
      style={{ originX: 0.5, originY: 0 }}
      animate={{ rotate: [-5.5, 5.5, -5.5] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <defs>
        <linearGradient id={`tb-body-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#58370f" />
          <stop offset="16%" stopColor="#b07d2b" />
          <stop offset="33%" stopColor="#fae7b2" />
          <stop offset="50%" stopColor="#d8a446" />
          <stop offset="78%" stopColor="#865818" />
          <stop offset="100%" stopColor="#462b0a" />
        </linearGradient>
        <linearGradient id={`tb-rim-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4a2e0a" />
          <stop offset="28%" stopColor="#fff1c7" />
          <stop offset="56%" stopColor="#be872e" />
          <stop offset="85%" stopColor="#efd080" />
          <stop offset="100%" stopColor="#3f2608" />
        </linearGradient>
        <radialGradient id={`tb-ball-${id}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fff6d6" />
          <stop offset="48%" stopColor="#d9a241" />
          <stop offset="100%" stopColor="#58370e" />
        </radialGradient>
        <linearGradient id={`tb-dark-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1c1104" />
          <stop offset="100%" stopColor="#5a380f" />
        </linearGradient>
      </defs>

      {/* Slender hanging chain */}
      <line x1={24} y1={0} x2={24} y2={42} stroke="#8f611c" strokeWidth={0.9} opacity={0.45} />
      {[3, 11, 19, 27, 35].map((y) => (
        <ellipse
          key={y}
          cx={24}
          cy={y + 3}
          rx={1.8}
          ry={3.8}
          fill="none"
          stroke={`url(#tb-rim-${id})`}
          strokeWidth={1.3}
        />
      ))}

      {/* Decorative suspension ring & crown */}
      <circle cx={24} cy={43.5} r={3.6} fill={`url(#tb-ball-${id})`} stroke="#58370f" strokeWidth={0.4} />
      <path d="M18 48.5 C18 44.5 30 44.5 30 48.5 Z" fill={`url(#tb-rim-${id})`} />
      <rect x={16.5} y={48} width={15} height={2.4} rx={1.2} fill={`url(#tb-rim-${id})`} />

      {/* Flared classical ghanta silhouette */}
      <path
        d="M17.5 50.4 C12.5 54 11.5 66 8 76 C6.5 80.5 4.8 83 4.8 85 H43.2 C43.2 83 41.5 80.5 40 76 C36.5 66 35.5 54 30.5 50.4 Z"
        fill={`url(#tb-body-${id})`}
        stroke="#4f310c"
        strokeWidth={0.45}
      />

      {/* Crisp embossed rings */}
      <path d="M13 59.5 C18 61.2 30 61.2 35 59.5" fill="none" stroke="#fff3c7" strokeWidth={0.85} opacity={0.7} />
      <path d="M13 60.8 C18 62.5 30 62.5 35 60.8" fill="none" stroke="#58370f" strokeWidth={0.7} opacity={0.6} />
      <path d="M10 70.5 C17 72.8 31 72.8 38 70.5" fill="none" stroke="#fff3c7" strokeWidth={0.9} opacity={0.7} />
      <path d="M10 71.8 C17 74.1 31 74.1 38 71.8" fill="none" stroke="#58370f" strokeWidth={0.8} opacity={0.65} />

      {/* Vertical metallic sheen */}
      <path d="M19.2 52 C16.5 60 14.5 70 12.2 81 C13.5 81 14.8 81 16 81 C17.8 70 19.6 60 21.2 52 Z" fill="#fff8de" opacity={0.34} />

      {/* Thick flared lip & inner shadow */}
      <ellipse cx={24} cy={85.2} rx={19.4} ry={3.8} fill={`url(#tb-rim-${id})`} />
      <ellipse cx={24} cy={86} rx={15.8} ry={2.4} fill={`url(#tb-dark-${id})`} />

      {/* Clapper stem & sphere */}
      <rect x={23.2} y={85} width={1.6} height={8} rx={0.8} fill={`url(#tb-body-${id})`} />
      <circle cx={24} cy={94.5} r={4.2} fill={`url(#tb-ball-${id})`} stroke="#58370f" strokeWidth={0.4} />
      <circle cx={22.6} cy={93} r={1.1} fill="#fff9e3" opacity={0.9} />
    </motion.svg>
  )
}
