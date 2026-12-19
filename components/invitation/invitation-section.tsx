import type { ReactNode } from 'react'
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
    <div className="relative flex w-full max-w-72 flex-col items-center gap-1 rounded-2xl border border-heading/25 bg-gradient-to-b from-white/80 to-peach/70 px-6 py-4 shadow-[0_10px_28px_-18px_color-mix(in_srgb,var(--heading)_65%,transparent)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
      />
      <span className="text-[11px] font-semibold tracking-[0.2em] text-heading/70">{label}</span>
      {children}
    </div>
  )
}

export function InvitationSection() {
  const { invitation } = content

  return (
    <section aria-labelledby="invitation-groom" className="jaali jaali-light relative isolate bg-peach">
      <AwaitingBlock bg="cream" waveTo="peach" />

      <div className="px-4 pb-16 pt-6">
        <div className="relative overflow-hidden rounded-[28px] border border-heading/15 p-2.5 text-heading shadow-[0_20px_48px_-24px_color-mix(in_srgb,var(--heading)_45%,transparent)]">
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
