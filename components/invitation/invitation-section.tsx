import type { ReactNode } from 'react'
import { FloralSprig } from '@/components/assets/floral-sprig'
import { Flourish } from '@/components/assets/flourish'
import { LotusMandala } from '@/components/assets/lotus-mandala'
import { PaisleyBand } from '@/components/assets/paisley-band'
import { WaveDivider } from '@/components/assets/wave-divider'
import { content } from '@/lib/content'
import { AwaitingBlock, Divider, Emblem, RevealLine } from './primitives'

function Highlighted({ part }: { part: { before: string; highlight: string; after: string } }) {
  return (
    <p className="text-pretty text-center text-[15px] leading-relaxed text-body/90">
      {part.before}
      <strong className="font-bold text-heading">{part.highlight}</strong>
      {part.after}
    </p>
  )
}

function CoupleNamePlate({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="relative isolate flex w-full max-w-80 flex-col items-center gap-2 py-4">
      {/* Subtle centered floral mandala halo behind name (no box) */}
      <LotusMandala
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-32 -translate-x-1/2 -translate-y-1/2 opacity-20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--petal)_22%,transparent)_0%,transparent_70%)]"
      />

      {/* Eyebrow role label with fine gold hairlines */}
      <div className="flex items-center gap-2">
        <span className="h-px w-5 bg-gradient-to-r from-transparent to-accent/70" />
        <span className="text-[11px] font-bold tracking-[0.22em] text-heading/80">{label}</span>
        <span className="h-px w-5 bg-gradient-to-l from-transparent to-accent/70" />
      </div>

      {/* Name flanked by delicate botanical blossoms */}
      <div className="flex items-center justify-center gap-2.5">
        <FloralSprig className="h-7 w-12 shrink-0 -scale-x-100 opacity-90" />
        {children}
        <FloralSprig className="h-7 w-12 shrink-0 opacity-90" />
      </div>

      {/* Delicate filigree underline */}
      <Flourish className="h-3.5 w-24 opacity-85" />
    </div>
  )
}

export function InvitationSection() {
  const { invitation } = content

  return (
    <section aria-labelledby="invitation-groom" className="jaali jaali-light relative isolate bg-peach">
      <AwaitingBlock bg="cream" waveTo="peach" />

      <div className="px-4 pb-16 pt-6">
        <div className="relative overflow-hidden rounded-[28px] border border-heading/15 p-2.5 text-heading shadow-[0_6px_18px_-12px_color-mix(in_srgb,var(--heading)_18%,transparent)]">
          <PaisleyBand className="absolute inset-0 h-full w-full" />
          <div className="relative flex flex-col items-center gap-5 rounded-[20px] border border-heading/10 bg-cream/95 px-5 py-9 backdrop-blur-sm">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
            />

            <RevealLine className="flex flex-col items-center gap-0.5 text-xs font-bold tracking-wide text-heading">
              {invitation.invocations.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </RevealLine>

            <RevealLine index={1} className="w-full">
              <blockquote className="rounded-xl border border-heading/10 bg-peach/55 px-4 py-3 text-center text-sm italic leading-relaxed text-body">
                {invitation.verse.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </blockquote>
            </RevealLine>

            <Divider className="py-1" />

            <RevealLine index={2}>
              <Highlighted part={invitation.intro} />
            </RevealLine>

            <RevealLine index={3} className="flex w-full justify-center">
              <CoupleNamePlate label="વરરાજા">
                <h2 id="invitation-groom" className="font-serif text-4xl font-bold leading-tight text-heading">
                  {content.hero.groom}
                </h2>
              </CoupleNamePlate>
            </RevealLine>

            <RevealLine>
              <Emblem />
            </RevealLine>

            <RevealLine index={1}>
              <Highlighted part={invitation.middle} />
            </RevealLine>

            <RevealLine index={2} className="flex w-full justify-center">
              <CoupleNamePlate label="કન્યા">
                <p className="font-serif text-4xl font-bold leading-tight text-heading">{content.hero.bride}</p>
              </CoupleNamePlate>
            </RevealLine>

            <RevealLine index={3}>
              <Highlighted part={invitation.closing} />
            </RevealLine>
          </div>
        </div>
      </div>

      <WaveDivider fill="dark" />
    </section>
  )
}
