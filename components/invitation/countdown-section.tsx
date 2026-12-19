'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ElephantPair } from '@/components/assets/elephant-pair'
import { GoldSparkles } from '@/components/assets/gold-sparkles'
import { WaveDivider } from '@/components/assets/wave-divider'
import { extras, toGujaratiDigits } from '@/lib/invitation-extras'
import { Divider } from './primitives'

const TARGET = new Date(extras.countdown.target).getTime()
const RADIUS = 42
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function getParts(now: number) {
  const diff = Math.max(0, TARGET - now)
  const s = Math.floor(diff / 1000)
  return [
    { value: Math.floor(s / 86400), max: 365 },
    { value: Math.floor((s % 86400) / 3600), max: 24 },
    { value: Math.floor((s % 3600) / 60), max: 60 },
    { value: s % 60, max: 60 },
  ]
}

function CountdownTile({ value, max, label }: { value: number | null; max: number; label: string }) {
  const progress = value === null ? 0 : Math.min(1, value / max)
  return (
    <div className="relative flex flex-col items-center gap-2.5 overflow-hidden rounded-2xl border border-accent/25 bg-dark-card/75 px-2 pb-3.5 pt-3 shadow-[0_12px_28px_-18px_var(--card-shadow)] backdrop-blur-md">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
      />
      <div className="relative aspect-square w-full max-w-[74px]">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx={50} cy={50} r={RADIUS} fill="none" stroke="var(--accent)" strokeOpacity={0.14} strokeWidth={4.5} />
          <circle
            cx={50}
            cy={50}
            r={RADIUS}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
            style={{ transition: 'stroke-dashoffset 0.6s ease', filter: 'drop-shadow(0 0 4px var(--accent))' }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-serif text-2xl font-bold tabular-nums text-accent">
          {value === null ? '–' : toGujaratiDigits(String(value).padStart(2, '0'))}
        </span>
      </div>
      <span className="text-xs font-semibold tracking-wide text-on-dark/90">{label}</span>
    </div>
  )
}

export function CountdownSection() {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const elephantX = useTransform(scrollYProgress, [0, 1], reduce ? ['4%', '4%'] : ['-35%', '20%'])
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const parts = now === null ? null : getParts(now)
  const label = parts
    ? extras.countdown.units.map((u, i) => `${toGujaratiDigits(parts[i].value)} ${u}`).join(', ')
    : extras.countdown.title

  return (
    <section ref={sectionRef} aria-labelledby="countdown-heading" className="jaali jaali-dark relative isolate overflow-hidden bg-dark">
      <GoldSparkles />
      <div className="relative flex flex-col items-center gap-6 px-5 pb-48 pt-10">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-[11px] font-medium tracking-[0.22em] text-accent/75">શુભ ઘડીની પ્રતીક્ષા</span>
          <h2 id="countdown-heading" className="shimmer-text text-balance font-serif text-3xl font-bold">
            {extras.countdown.title}
          </h2>
        </div>
        <Divider tone="dark" />
        <div role="timer" aria-label={label} className="grid w-full grid-cols-4 gap-2.5 pt-1">
          {extras.countdown.units.map((unit, i) => (
            <CountdownTile key={unit} value={parts ? parts[i].value : null} max={parts ? parts[i].max : 1} label={unit} />
          ))}
        </div>
      </div>

      <div aria-hidden className="absolute inset-x-0 bottom-11 h-36">
        <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent" />
        <motion.div className="absolute bottom-0 left-0 w-[440px]" style={{ x: elephantX }}>
          <ElephantPair className="h-auto w-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]" />
        </motion.div>
      </div>

      <WaveDivider fill="cream" />
    </section>
  )
}
