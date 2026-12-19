'use client'

import { motion } from 'framer-motion'
import type { ComponentType } from 'react'
import { GroomOnHorse } from '@/components/assets/groom-horse'
import { Haveli } from '@/components/assets/haveli'
import { Mandap } from '@/components/assets/mandap'
import { WaveDivider } from '@/components/assets/wave-divider'
import { content } from '@/lib/content'
import { toGujaratiDigits } from '@/lib/invitation-extras'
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

        <ul className="flex w-full flex-col gap-6">
          {venues.list.map((venue, i) => {
            const Illustration = ILLUSTRATIONS[i % ILLUSTRATIONS.length]
            const num = toGujaratiDigits(String(i + 1).padStart(2, '0'))
            return (
              <motion.li
                key={venue.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
              >
                <article className="overflow-hidden rounded-3xl border border-heading/15 bg-white/75 p-3 shadow-[0_14px_34px_-22px_color-mix(in_srgb,var(--heading)_60%,transparent)] backdrop-blur-sm">
                  {/* Framed dark emerald illustration banner */}
                  <div className="jaali jaali-dark relative isolate flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-accent/25 bg-gradient-to-b from-dark-card via-dark to-dark p-2">
                    <span className="absolute left-3 top-3 z-10 rounded-full border border-accent/35 bg-dark/70 px-2.5 py-0.5 font-serif text-[11px] font-bold text-accent backdrop-blur-sm">
                      {num}
                    </span>
                    <Illustration className="h-36 w-full max-w-[220px] text-accent drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]" />
                  </div>

                  {/* Clean card body */}
                  <div className="flex flex-col items-center gap-3 px-3 pb-2 pt-5 text-center">
                    <h3 className="font-serif text-xl font-bold text-heading">{venue.title}</h3>
                    <div className="flex flex-col gap-0.5">
                      {venue.lines.map((line) => (
                        <p key={line} className="text-sm font-medium leading-relaxed text-body/90">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </ul>
      </div>

      <WaveDivider fill="dark" />
    </section>
  )
}
