import { Building2, Sparkles } from 'lucide-react'
import { Flourish } from '@/components/assets/flourish'
import { WaveDivider } from '@/components/assets/wave-divider'
import { content } from '@/lib/content'
import { ArchChipGrid, AwaitingBlock, Divider, FadeUp, SectionHeading } from './primitives'

function NameGroup({ id, heading, names }: { id: string; heading: string; names: readonly string[] }) {
  return (
    <section aria-labelledby={id} className="flex w-full flex-col items-center gap-4">
      <FadeUp className="flex w-full flex-col items-center gap-2">
        <SectionHeading id={id}>{heading}</SectionHeading>
        <Divider />
      </FadeUp>
      <ArchChipGrid names={names} />
    </section>
  )
}

export function RelativesSection() {
  const { relatives, blessings } = content

  return (
    <div className="jaali jaali-light relative isolate bg-peach">
      <div className="flex flex-col items-center gap-9 px-5 pb-12 pt-8">
        <FadeUp>
          <span className="inline-flex items-center gap-2 rounded-full border border-heading/20 bg-white/70 px-4 py-1.5 text-xs font-bold text-heading backdrop-blur-sm">
            <Building2 className="size-3.5 shrink-0 text-heading/75" aria-hidden />
            {relatives.firm}
          </span>
        </FadeUp>

        <NameGroup id="darshan-heading" heading={relatives.darshan.heading} names={relatives.darshan.names} />
        <NameGroup id="arrival-heading" heading={relatives.arrival.heading} names={relatives.arrival.names} />

        <FadeUp className="w-full pt-1">
          <aside aria-labelledby="tahuko-heading" className="flex w-full flex-col">
            <div className="relative overflow-hidden rounded-3xl border border-accent/35 bg-gradient-to-br from-dark via-dark-card to-dark px-5 py-6 text-center shadow-[0_6px_18px_-12px_var(--card-shadow)]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
              />
              <span aria-hidden className="pointer-events-none absolute left-3.5 top-3.5 size-2.5 border-l border-t border-accent/55" />
              <span aria-hidden className="pointer-events-none absolute right-3.5 top-3.5 size-2.5 border-r border-t border-accent/55" />
              <span aria-hidden className="pointer-events-none absolute bottom-3.5 left-3.5 size-2.5 border-b border-l border-accent/55" />
              <span aria-hidden className="pointer-events-none absolute bottom-3.5 right-3.5 size-2.5 border-b border-r border-accent/55" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-0.5 text-[11px] font-bold tracking-widest text-accent">
                <Sparkles className="size-3" aria-hidden />
                <h2 id="tahuko-heading" className="font-serif text-sm font-bold">
                  {blessings.tahuko.heading}
                </h2>
              </span>
              <div className="mt-3.5 flex flex-col gap-1.5 text-sm leading-relaxed text-on-dark/95">
                {blessings.tahuko.lines.map((line) => (
                  <p key={line} className="text-pretty">
                    {line}
                  </p>
                ))}
              </div>
              <Flourish className="mx-auto mt-3.5 h-3.5 w-20 opacity-85" />
            </div>
          </aside>
        </FadeUp>
      </div>

      <WaveDivider fill="cream" />
      <AwaitingBlock bg="cream" waveTo="dark" />
    </div>
  )
}
