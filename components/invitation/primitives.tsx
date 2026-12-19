'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { FloralSprig } from '@/components/assets/floral-sprig'
import { Flourish } from '@/components/assets/flourish'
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
    <div className="relative rounded-full border border-accent/45 bg-accent/10 px-6 py-2 shadow-[0_2px_10px_-6px_color-mix(in_srgb,var(--accent)_35%,transparent)] backdrop-blur-sm">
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
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ show: { transition: { staggerChildren: 0.045 } } }}
      className="relative w-full overflow-hidden rounded-[26px] border border-heading/20 bg-gradient-to-b from-white/85 via-cream/90 to-peach/65 p-1.5 shadow-[0_4px_14px_-10px_color-mix(in_srgb,var(--heading)_18%,transparent)] backdrop-blur-sm"
    >
      <div className="relative rounded-[20px] border border-accent/45 px-3 py-4">
        {/* Top metallic gold shimmer line */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
        />

        {/* Delicate letterpress corner ticks */}
        <span aria-hidden className="pointer-events-none absolute left-2.5 top-2.5 size-2.5 border-l border-t border-accent/65" />
        <span aria-hidden className="pointer-events-none absolute right-2.5 top-2.5 size-2.5 border-r border-t border-accent/65" />
        <span aria-hidden className="pointer-events-none absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-accent/65" />
        <span aria-hidden className="pointer-events-none absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-accent/65" />

        <ul className="relative grid w-full grid-cols-2">
          {names.map((name, idx) => {
            const isOddLast = names.length % 2 === 1 && idx === names.length - 1
            const hasVerticalDivider = idx % 2 === 0 && !isOddLast
            const hasBottomDivider = idx < names.length - (names.length % 2 === 1 ? 1 : 2)

            return (
              <motion.li
                key={name}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                }}
                className={cn(
                  'relative flex flex-col items-center justify-center px-2.5 py-3 text-center text-[13px] font-bold leading-snug text-body odd:last:col-span-2',
                  hasVerticalDivider &&
                    'before:pointer-events-none before:absolute before:inset-y-2 before:right-0 before:w-px before:bg-gradient-to-b before:from-transparent before:via-heading/15 before:to-transparent',
                  hasBottomDivider &&
                    'after:pointer-events-none after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-heading/12 after:to-transparent',
                )}
              >
                <span aria-hidden className="mb-1 flex items-center gap-1 text-accent">
                  <span className="h-px w-3 bg-accent/45" />
                  <span className="size-1 rotate-45 bg-accent" />
                  <span className="h-px w-3 bg-accent/45" />
                </span>
                <span className="text-balance">{name}</span>
              </motion.li>
            )
          })}
        </ul>

        <div className="mt-2 flex justify-center">
          <Flourish className="h-3.5 w-20 opacity-80" />
        </div>
      </div>
    </motion.div>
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
      <div className="px-5 py-5">
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-heading/12 bg-white/55 px-4 py-3.5 shadow-[0_4px_12px_-10px_color-mix(in_srgb,var(--heading)_16%,transparent)] backdrop-blur-sm">
          <FloralSprig className="h-7 w-12 shrink-0 -scale-x-100" />
          <div className="flex flex-col items-center gap-0.5 text-center">
            <p className="font-serif text-base font-bold text-heading">{content.awaiting.label}</p>
            <p className="text-pretty text-sm font-medium leading-relaxed text-body/90">{content.awaiting.name}</p>
          </div>
          <FloralSprig className="h-7 w-12 shrink-0" />
        </div>
      </div>
      {waveTo && <WaveDivider fill={waveTo} />}
    </div>
  )
}
