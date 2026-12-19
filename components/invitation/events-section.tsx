'use client'

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CalendarDays, Clock } from 'lucide-react'
import { type ComponentType, useMemo, useRef, useState } from 'react'
import { BrassDiya } from '@/components/assets/brass-diya'
import { Dandiya, Dhol, HaldiBowl, WeddingRings } from '@/components/assets/event-icons'
import { GoldSparkles } from '@/components/assets/gold-sparkles'
import { GroomOnHorse } from '@/components/assets/groom-horse'
import { GaneshSilhouette } from '@/components/assets/jharokha-ganesh'
import { LotusMandala } from '@/components/assets/lotus-mandala'
import { Mandap } from '@/components/assets/mandap'
import { WaveDivider } from '@/components/assets/wave-divider'
import { content } from '@/lib/content'
import { toGujaratiDigits } from '@/lib/invitation-extras'
import { cn } from '@/lib/utils'
import { Divider, FadeUp } from './primitives'

const ICONS: ComponentType<{ className?: string }>[] = [
  GaneshSilhouette,
  Mandap,
  BrassDiya,
  HaldiBowl,
  Dandiya,
  GroomOnHorse,
  Dhol,
  WeddingRings,
]

type EventItem = {
  index: number
  title: string
  date: string
  time: string
}

function shortDayLabel(date: string) {
  // Turns "તા.૧૨-૨-૨૦૨૭ શુક્રવાર" into "૧૨ ફેબ્રુ." / concise chip text
  const parts = date.replace(/^તા\./, '').trim().split(/\s+/)
  const dmy = parts[0]?.split('-')[0] ?? ''
  const weekday = parts[1] ?? ''
  return weekday ? `${dmy} ${weekday}` : parts[0] ?? date
}

function cleanTime(time: string) {
  return time.replace(/:-/g, '').trim()
}

function TimelineCard({ event, isFirstInGroup }: { event: EventItem; isFirstInGroup: boolean }) {
  const Icon = ICONS[event.index % ICONS.length]
  const num = toGujaratiDigits(String(event.index + 1).padStart(2, '0'))

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn('relative pl-8', isFirstInGroup ? 'pt-1' : '')}
    >
      {/* Timeline diamond node */}
      <span
        aria-hidden
        className="absolute left-[5px] top-1/2 z-10 size-3 -translate-y-1/2 rotate-45 rounded-[2px] border border-accent bg-dark shadow-[0_0_10px_color-mix(in_srgb,var(--accent)_70%,transparent)]"
      />
      <span
        aria-hidden
        className="absolute left-[17px] top-1/2 h-px w-4 -translate-y-1/2 bg-gradient-to-r from-accent/70 to-transparent"
      />

      {/* Modern horizontal glass-emerald card */}
      <article className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-accent/25 bg-dark-card/80 p-3.5 shadow-[0_10px_30px_-18px_var(--card-shadow)] backdrop-blur-md transition-colors duration-300 hover:border-accent/55 hover:bg-dark-card">
        {/* Subtle top-left metallic sheen */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
        />

        {/* Framed icon medallion */}
        <div className="relative flex size-[72px] shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-gradient-to-br from-dark via-dark to-dark-card/60 p-2 shadow-inner">
          <Icon className="h-full w-full text-accent transition-transform duration-300 group-hover:scale-105" />
          <span className="absolute -left-1.5 -top-1.5 rounded-md border border-accent/35 bg-dark px-1.5 py-0.5 font-serif text-[10px] font-bold leading-none text-accent/90">
            {num}
          </span>
        </div>

        {/* Event details */}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 text-left">
          <h3 className="font-serif text-xl font-bold leading-snug text-accent">{event.title}</h3>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-on-dark">
              <Clock className="size-3 shrink-0 text-accent" aria-hidden />
              {cleanTime(event.time)}
            </span>
          </div>

          <p className="inline-flex items-center gap-1.5 text-xs text-on-dark/75">
            <CalendarDays className="size-3 shrink-0 text-accent/70" aria-hidden />
            <span>{event.date}</span>
          </p>
        </div>
      </article>
    </motion.li>
  )
}

export function EventsSection() {
  const { events } = content
  const reduce = useReducedMotion()
  const headingRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [activeDate, setActiveDate] = useState<string>('ALL')

  const { scrollYProgress: headingProgress } = useScroll({ target: headingRef, offset: ['start end', 'end start'] })
  const mandalaRotate = useTransform(headingProgress, [0, 1], reduce ? [0, 0] : [0, 90])

  const { scrollYProgress: listProgress } = useScroll({ target: listRef, offset: ['start 80%', 'end 65%'] })

  const indexedEvents = useMemo<EventItem[]>(
    () => events.list.map((item, index) => ({ ...item, index })),
    [events.list],
  )

  const uniqueDates = useMemo(
    () => Array.from(new Set(events.list.map((e) => e.date))),
    [events.list],
  )

  const groupedEvents = useMemo(() => {
    const filtered = activeDate === 'ALL' ? indexedEvents : indexedEvents.filter((e) => e.date === activeDate)
    const groups: { date: string; items: EventItem[] }[] = []
    for (const item of filtered) {
      const last = groups[groups.length - 1]
      if (last && last.date === item.date) {
        last.items.push(item)
      } else {
        groups.push({ date: item.date, items: [item] })
      }
    }
    return groups
  }, [activeDate, indexedEvents])

  return (
    <section aria-labelledby="events-heading" className="jaali jaali-dark relative isolate overflow-hidden bg-dark">
      <GoldSparkles />

      <div className="relative flex flex-col items-center gap-7 px-5 pb-16 pt-8">
        {/* Sacred invocations & verse */}
        <FadeUp className="flex flex-col items-center gap-3 text-center">
          <div className="flex flex-col gap-0.5 text-sm font-bold tracking-wide text-on-dark/95">
            {events.invocations.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <blockquote className="max-w-[340px] text-pretty text-xs italic leading-relaxed text-accent/90">
            {events.verse.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </blockquote>
        </FadeUp>

        {/* Section heading with rotating mandala watermark */}
        <div ref={headingRef} className="flex flex-col items-center gap-3">
          <div className="relative flex items-center justify-center py-9">
            <motion.div aria-hidden className="absolute size-52 text-accent opacity-20" style={{ rotate: mandalaRotate }}>
              <LotusMandala className="h-full w-full" />
            </motion.div>
            <div className="relative flex flex-col items-center gap-1 text-center">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent/75">
                લગ્નોત્સવ કાર્યક્રમ
              </span>
              <h2 id="events-heading" className="font-serif text-4xl font-bold text-accent">
                {events.heading}
              </h2>
            </div>
          </div>
          <Divider tone="dark" />
        </div>

        {/* Modern pill day-filter bar */}
        <div
          role="tablist"
          aria-label="દિવસ મુજબ પ્રસંગો"
          className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto pb-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeDate === 'ALL'}
            onClick={() => setActiveDate('ALL')}
            className={cn(
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              activeDate === 'ALL'
                ? 'border-accent bg-accent text-on-accent shadow-[0_0_16px_-4px_color-mix(in_srgb,var(--accent)_75%,transparent)]'
                : 'border-accent/25 bg-dark-card/60 text-on-dark/80 hover:border-accent/55 hover:text-on-dark',
            )}
          >
            બધા ({toGujaratiDigits(events.list.length)})
          </button>
          {uniqueDates.map((date) => {
            const selected = activeDate === date
            return (
              <button
                key={date}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveDate(date)}
                className={cn(
                  'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                  selected
                    ? 'border-accent bg-accent text-on-accent shadow-[0_0_16px_-4px_color-mix(in_srgb,var(--accent)_75%,transparent)]'
                    : 'border-accent/25 bg-dark-card/60 text-on-dark/80 hover:border-accent/55 hover:text-on-dark',
                )}
              >
                {shortDayLabel(date)}
              </button>
            )
          })}
        </div>

        {/* Modern grouped timeline */}
        <div ref={listRef} className="relative w-full">
          {/* Scroll-linked gold vertical timeline rail */}
          <div aria-hidden className="absolute bottom-2 left-[10.5px] top-2 w-px bg-accent/20">
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent to-accent/40 shadow-[0_0_8px_var(--accent)]"
              style={{ scaleY: listProgress }}
            />
          </div>

          <div className="flex flex-col gap-6">
            <AnimatePresence mode="popLayout">
              {groupedEvents.map((group) => (
                <motion.div
                  key={group.date}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col gap-3"
                >
                  {/* Day chapter pill */}
                  <div className="relative pl-8">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/15 px-3 py-1 text-[11px] font-bold tracking-wide text-accent backdrop-blur-sm">
                      <CalendarDays className="size-3 shrink-0" aria-hidden />
                      {group.date}
                    </span>
                  </div>

                  <ol className="flex flex-col gap-3.5">
                    {group.items.map((event, idx) => (
                      <TimelineCard key={event.title} event={event} isFirstInGroup={idx === 0} />
                    ))}
                  </ol>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <WaveDivider fill="cream" />
    </section>
  )
}
