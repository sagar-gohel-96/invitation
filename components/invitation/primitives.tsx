'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Flourish } from '@/components/assets/flourish'
import { Peacock } from '@/components/assets/peacock'
import { WaveDivider } from '@/components/assets/wave-divider'
import { content } from '@/lib/content'
import { cn } from '@/lib/utils'

type PaletteVar = 'dark' | 'cream' | 'peach'

export function Divider({ tone = 'light', className }: { tone?: 'light' | 'dark'; className?: string }) {
  const color = tone === 'dark' ? 'var(--accent)' : 'var(--heading)'
  return (
    <div aria-hidden className={cn('flex w-full items-center justify-center gap-2', className)}>
      <span className="h-px w-20" style={{ background: `linear-gradient(to right, transparent, ${color})` }} />
      <span className="size-1.5 rotate-45" style={{ background: color }} />
      <span className="h-px w-20" style={{ background: `linear-gradient(to left, transparent, ${color})` }} />
    </div>
  )
}

export function FadeUp({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

/** Reveals a single line as it scrolls into view; small index delay staggers lines that enter together. */
export function RevealLine({ children, className, index = 0 }: { children: ReactNode; className?: string; index?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.55 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.1 }}
    >
      {children}
    </motion.div>
  )
}

export function Emblem({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <div className={cn('flex flex-col items-center gap-0.5', tone === 'dark' ? 'text-accent' : 'text-heading')}>
      <Flourish className="h-4 w-20" />
      <span className="font-serif text-sm font-semibold tracking-wider">{content.hero.emblem}</span>
      <Flourish className="h-4 w-20 rotate-180" />
    </div>
  )
}

export function TicketBadge({ children }: { children: ReactNode }) {
  return (
    <div className="relative rounded-full border border-accent/45 bg-accent/10 px-6 py-2 shadow-[0_0_20px_-8px_color-mix(in_srgb,var(--accent)_70%,transparent)] backdrop-blur-sm">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
      />
      <p className="relative text-sm font-semibold tracking-wide text-on-dark">{children}</p>
    </div>
  )
}

export function ArchChipGrid({ names }: { names: readonly string[] }) {
  return (
    <motion.ul
      className="grid w-full grid-cols-2 gap-2.5"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
    >
      {names.map((name) => (
        <motion.li
          key={name}
          variants={{
            hidden: { opacity: 0, y: 14, scale: 0.97 },
            show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
          }}
          className="relative flex min-h-16 flex-col items-center justify-center overflow-hidden rounded-2xl border border-heading/15 bg-white/65 px-3 py-3 text-center text-[13px] font-bold leading-snug text-body shadow-[0_6px_18px_-14px_color-mix(in_srgb,var(--heading)_65%,transparent)] backdrop-blur-sm transition-colors hover:border-heading/35 odd:last:col-span-2"
        >
          <span
            aria-hidden
            className="mb-1 size-1 rotate-45 bg-accent"
          />
          {name}
        </motion.li>
      ))}
    </motion.ul>
  )
}

export function SectionHeading({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={cn('text-balance text-center font-serif text-2xl font-bold tracking-wide text-heading', className)}>
      {children}
    </h2>
  )
}

export function AwaitingBlock({ bg = 'cream', waveTo }: { bg?: 'cream' | 'peach'; waveTo?: PaletteVar }) {
  return (
    <div className={bg === 'cream' ? 'bg-cream' : 'bg-peach'}>
      <div className="px-5 py-6">
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-heading/12 bg-white/55 px-4 py-3.5 shadow-[0_8px_24px_-18px_color-mix(in_srgb,var(--heading)_55%,transparent)] backdrop-blur-sm">
          <Peacock className="h-12 w-16 shrink-0" />
          <div className="flex flex-col items-center gap-0.5 text-center">
            <p className="font-serif text-base font-bold text-heading">{content.awaiting.label}</p>
            <p className="text-pretty text-sm font-medium leading-relaxed text-body/90">{content.awaiting.name}</p>
          </div>
          <Peacock className="h-12 w-16 shrink-0 -scale-x-100" />
        </div>
      </div>
      {waveTo && <WaveDivider fill={waveTo} />}
    </div>
  )
}
