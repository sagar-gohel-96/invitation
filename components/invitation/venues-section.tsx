'use client'

import { motion } from 'framer-motion'
import type { ComponentType } from 'react'
import { Flourish } from '@/components/assets/flourish'
import { GroomOnHorse } from '@/components/assets/groom-horse'
import { Haveli } from '@/components/assets/haveli'
import { Mandap } from '@/components/assets/mandap'
import { WaveDivider } from '@/components/assets/wave-divider'
import { content } from '@/lib/content'
import { toGujaratiDigits } from '@/lib/invitation-extras'
import { cn } from '@/lib/utils'
import { Divider, FadeUp, SectionHeading } from './primitives'

const ILLUSTRATIONS: ComponentType<{ className?: string }>[] = [Haveli, GroomOnHorse, Mandap]

export function VenuesSection() {
  const { venues } = content

  return (
    <section aria-labelledby="venues-heading" className="jaali jaali-light relative isolate bg-cream">
      <div className="flex flex-col items-center gap-7 px-5 pb-16 pt-8">
        <FadeUp className="flex flex-col items-center gap-2 text-center">
          <span className="text-[11px] font-semibold tracking-[0.22em] text-heading/70">લગ્ન સ્થળ માર્ગદર્શન</span>
          <SectionHeading id="venues-heading" className="text-3xl">
            શુભ સ્થળો
          </SectionHeading>
          <Divider />
        </FadeUp>

        {/* Minimalist single-frame venue list (no nested boxes) */}
        <div className="relative w-full overflow-hidden rounded-[26px] border border-heading/15 bg-gradient-to-b from-white/80 via-cream/85 to-peach/55 p-1.5 shadow-[0_4px_14px_-10px_color-mix(in_srgb,var(--heading)_18%,transparent)] backdrop-blur-sm">
          <div className="relative rounded-[20px] border border-accent/40 px-4 py-4">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
            />
            <span aria-hidden className="pointer-events-none absolute left-2.5 top-2.5 size-2.5 border-l border-t border-accent/60" />
            <span aria-hidden className="pointer-events-none absolute right-2.5 top-2.5 size-2.5 border-r border-t border-accent/60" />
            <span aria-hidden className="pointer-events-none absolute bottom-2.5 left-2.5 size-2.5 border-b border-l border-accent/60" />
            <span aria-hidden className="pointer-events-none absolute bottom-2.5 right-2.5 size-2.5 border-b border-r border-accent/60" />

            <ul className="flex flex-col">
              {venues.list.map((venue, i) => {
                const Illustration = ILLUSTRATIONS[i % ILLUSTRATIONS.length]
                const num = toGujaratiDigits(String(i + 1).padStart(2, '0'))
                const isLast = i === venues.list.length - 1

                return (
                  <motion.li
                    key={venue.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
                    className={cn(
                      'relative flex items-center gap-4 py-4',
                      !isLast &&
                        'after:pointer-events-none after:absolute after:inset-x-2 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-heading/15 after:to-transparent',
                    )}
                  >
                    {/* Minimal radial artwork halo (no rectangular frame) */}
                    <div className="relative flex size-24 shrink-0 items-center justify-center">
                      <div
                        aria-hidden
                        className="absolute inset-1 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_22%,transparent)_0%,color-mix(in_srgb,var(--peach)_70%,transparent)_58%,transparent_76%)]"
                      />
                      <Illustration className="relative h-22 w-22 drop-shadow-[0_3px_8px_var(--card-shadow)]" />
                    </div>

                    {/* Clean minimalist typography */}
                    <div className="flex min-w-0 flex-1 flex-col gap-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-xs font-bold tracking-widest text-heading/65">{num}</span>
                        <span aria-hidden className="h-px w-6 bg-accent/55" />
                      </div>
                      <h3 className="font-serif text-lg font-bold leading-snug text-heading">{venue.title}</h3>
                      <div className="flex flex-col gap-0.5">
                        {venue.lines.map((line) => (
                          <p key={line} className="text-[13px] font-medium leading-relaxed text-body/85">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  </motion.li>
                )
              })}
            </ul>

            <div className="mt-1 flex justify-center">
              <Flourish className="h-3.5 w-20 opacity-80" />
            </div>
          </div>
        </div>
      </div>

      <WaveDivider fill="dark" />
    </section>
  )
}
