import { BrassDiya } from '@/components/assets/brass-diya'
import { Flourish } from '@/components/assets/flourish'
import { WaveDivider } from '@/components/assets/wave-divider'
import { content } from '@/lib/content'
import { ArchChipGrid, Divider, FadeUp, SectionHeading } from './primitives'

function HangingDiya() {
  return (
    <div aria-hidden className="flex flex-col items-center">
      <span className="h-8 w-px bg-gradient-to-b from-transparent to-heading/60" />
      <span className="size-1.5 rounded-full bg-heading/60" />
      <BrassDiya className="-mt-0.5 h-14 w-12 drop-shadow-sm" />
    </div>
  )
}

export function BlessingsSection() {
  const { blessings } = content

  return (
    <section aria-labelledby="blessings-heading" className="jaali jaali-light relative isolate bg-cream">
      <div className="flex flex-col items-center gap-8 px-5 pb-14 pt-2">
        <FadeUp className="flex w-full flex-col items-center gap-3">
          <HangingDiya />
          <div className="relative flex w-full flex-col items-center gap-3 overflow-hidden rounded-3xl border border-heading/15 bg-gradient-to-b from-white/80 to-peach/60 px-5 py-6 text-center shadow-[0_4px_14px_-10px_color-mix(in_srgb,var(--heading)_18%,transparent)]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
            />
            <span aria-hidden className="pointer-events-none absolute left-3.5 top-3.5 size-2.5 border-l border-t border-accent/65" />
            <span aria-hidden className="pointer-events-none absolute right-3.5 top-3.5 size-2.5 border-r border-t border-accent/65" />
            <span aria-hidden className="pointer-events-none absolute bottom-3.5 left-3.5 size-2.5 border-b border-l border-accent/65" />
            <span aria-hidden className="pointer-events-none absolute bottom-3.5 right-3.5 size-2.5 border-b border-r border-accent/65" />

            <span className="inline-flex rounded-full border border-heading/20 bg-heading/8 px-4 py-1 text-[11px] font-bold tracking-[0.18em] text-heading">
              <h2 id="blessings-heading" className="font-serif text-sm font-bold">
                {blessings.heading}
              </h2>
            </span>
            <div className="flex flex-col items-center gap-1 text-base font-bold text-body">
              {blessings.elders.map((name) => (
                <p key={name}>{name}</p>
              ))}
            </div>
            <Flourish className="h-3.5 w-20 opacity-85" />
          </div>
        </FadeUp>

        <FadeUp className="flex w-full flex-col items-center gap-2">
          <SectionHeading>{blessings.signedBy}</SectionHeading>
          <Divider />
        </FadeUp>

        <ArchChipGrid names={blessings.family} />
      </div>

      <WaveDivider fill="peach" />
    </section>
  )
}
