'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ElephantPair } from '@/components/assets/elephant-pair'
import { GoldSparkles } from '@/components/assets/gold-sparkles'
import { WaveDivider } from '@/components/assets/wave-divider'
import { extras } from '@/lib/invitation-extras'
import { Divider } from './primitives'

const TARGET = new Date(extras.countdown.target).getTime()

function getParts(now: number) {
  const diff = Math.max(0, TARGET - now)
  const s = Math.floor(diff / 1000)
  return [
    Math.floor(s / 86400),
    Math.floor((s % 86400) / 3600),
    Math.floor((s % 3600) / 60),
    s % 60,
  ]
}

function DigitalUnit({ value, label }: { value: number | null; label: string }) {
  const display = value === null ? '--' : String(value).padStart(2, '0')
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex h-16 w-full items-center justify-center overflow-hidden rounded-xl border border-accent/35 bg-dark/90 px-1.5 shadow-[inset_0_1px_4px_rgba(0,0,0,0.16)]">
        {/* Subtle top gloss & split-flap center hairline */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-accent/10 to-transparent"
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-1 top-1/2 h-px bg-accent/20" />

        <span className="relative font-mono text-[26px] font-bold leading-none tracking-wider tabular-nums text-accent drop-shadow-[0_0_10px_color-mix(in_srgb,var(--accent)_45%,transparent)]">
          {display}
        </span>
      </div>
      <span className="text-[11px] font-semibold tracking-wide text-on-dark/85">{label}</span>
    </div>
  )
}

function ClockColon({ reduce }: { reduce: boolean | null }) {
  return (
    <motion.div
      aria-hidden
      className="flex flex-col items-center justify-center gap-1.5 pb-6"
      animate={reduce ? undefined : { opacity: [1, 0.25, 1] }}
      transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
    >
      <span className="size-1.5 rounded-full bg-accent shadow-[0_0_6px_var(--accent)]" />
      <span className="size-1.5 rounded-full bg-accent shadow-[0_0_6px_var(--accent)]" />
    </motion.div>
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
    ? extras.countdown.units.map((u, i) => `${parts[i]} ${u}`).join(', ')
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

        {/* Royal digital clock frame */}
        <div className="relative w-full overflow-hidden rounded-3xl border border-accent/40 bg-dark-card/85 p-3.5 shadow-[0_8px_20px_-12px_var(--card-shadow)] backdrop-blur-md">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
          />

          <div className="mb-3 flex items-center justify-center">
            <span className="rounded-full border border-accent/30 bg-dark/65 px-3.5 py-1 text-[10px] font-bold tracking-[0.18em] text-accent">
              {extras.countdown.dateLabel}
            </span>
          </div>

          <div
            role="timer"
            aria-label={label}
            className="grid w-full grid-cols-[1.15fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-1.5"
          >
            {extras.countdown.units.map((unit, i) => (
              <div key={unit} className="contents">
                <DigitalUnit value={parts ? parts[i] : null} label={unit} />
                {i < extras.countdown.units.length - 1 && <ClockColon reduce={reduce} />}
              </div>
            ))}
          </div>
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
