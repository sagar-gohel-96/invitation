'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useId, useRef } from 'react'

const rand = (i: number, n: number) => {
  const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453
  return Math.round((v - Math.floor(v)) * 1000) / 1000
}

const SPARKLES = Array.from({ length: 20 }, (_, i) => ({
  left: rand(i, 1) * 100,
  top: rand(i, 2) * 100,
  size: Math.round(8 + rand(i, 3) * 10),
  delay: rand(i, 4) * 6,
  duration: 2.8 + rand(i, 5) * 4,
}))

/** Crisp faceted gold-foil sparkles with a tight luminous core and scroll parallax. */
export function GoldSparkles({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [55, -55])

  return (
    <div ref={ref} aria-hidden className={className ?? 'pointer-events-none absolute inset-0 overflow-hidden'}>
      <svg width={0} height={0} className="absolute" aria-hidden>
        <defs>
          <radialGradient id={`sp-core-${id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#f6d581" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#e6c27a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`sp-facet-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffdf0" />
            <stop offset="50%" stopColor="#f2cb6e" />
            <stop offset="100%" stopColor="#bf8a2f" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div className="absolute inset-0" style={{ y }}>
        {SPARKLES.map((s, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 28 28"
            className="absolute"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
            initial={{ opacity: reduce ? 0.5 : 0 }}
            animate={reduce ? undefined : { opacity: [0, 0.95, 0], scale: [0.5, 1.05, 0.5] }}
            transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx={14} cy={14} r={10} fill={`url(#sp-core-${id})`} />
            <path
              d="M14 1 C14.5 9.2 18.8 13.5 27 14 C18.8 14.5 14.5 18.8 14 27 C13.5 18.8 9.2 14.5 1 14 C9.2 13.5 13.5 9.2 14 1 Z"
              fill={`url(#sp-facet-${id})`}
            />
            <circle cx={14} cy={14} r={1.6} fill="#ffffff" />
          </motion.svg>
        ))}
      </motion.div>
    </div>
  )
}
