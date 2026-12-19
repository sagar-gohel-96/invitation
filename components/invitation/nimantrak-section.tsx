import { Download, MapPin, MessageCircle, Phone } from 'lucide-react'
import { MarigoldToran } from '@/components/assets/marigold-toran'
import { PaisleyBand } from '@/components/assets/paisley-band'
import { Peacock } from '@/components/assets/peacock'
import { content } from '@/lib/content'
import { extras } from '@/lib/invitation-extras'
import { Divider, FadeUp } from './primitives'

export function NimantrakSection() {
  const { nimantrak } = content
  const whatsappNumber = nimantrak.phones[0].tel.replace('+', '')
  const whatsappText = encodeURIComponent(`${extras.nimantrak.rsvp} – ${content.meta.title}`)

  return (
    <section aria-labelledby="nimantrak-heading" className="jaali jaali-dark relative isolate bg-dark">
      <FadeUp className="flex flex-col items-center gap-6 px-5 pb-10 pt-8 text-center">
        {/* Modern frosted host contact card */}
        <div className="relative flex w-full flex-col items-center gap-5 overflow-hidden rounded-3xl border border-accent/30 bg-dark-card/80 px-5 py-7 shadow-[0_20px_48px_-22px_var(--card-shadow)] backdrop-blur-md">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
          />

          <div className="flex flex-col items-center gap-2">
            <h2 id="nimantrak-heading" className="flex items-center gap-2 font-serif text-2xl font-bold text-accent">
              {nimantrak.heading.split(' ').map((part, i) => (
                <span key={i} className={part.includes(':') ? 'tracking-[0.22em] text-accent/70' : undefined}>
                  {part}
                </span>
              ))}
            </h2>
            <Divider tone="dark" />
          </div>

          <div className="flex flex-col gap-1 text-base font-bold text-on-dark">
            {nimantrak.names.map((name) => (
              <p key={name}>{name}</p>
            ))}
          </div>

          <address className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-dark/60 px-4 py-1.5 text-xs not-italic leading-relaxed text-on-dark/85">
            <MapPin className="size-3.5 shrink-0 text-accent" aria-hidden />
            {nimantrak.address}
          </address>

          <div className="grid w-full grid-cols-2 gap-2.5">
            {nimantrak.phones.map((phone) => (
              <a
                key={phone.tel}
                href={`tel:${phone.tel}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-accent/45 bg-dark/60 px-3 py-2.5 text-sm font-bold tracking-wide text-accent transition-colors hover:bg-accent hover:text-on-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Phone aria-hidden className="size-3.5 shrink-0" />
                {phone.display}
              </a>
            ))}
          </div>

          <div className="flex w-full flex-col gap-2.5">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 font-serif text-base font-bold text-on-accent shadow-[0_10px_28px_-10px_color-mix(in_srgb,var(--accent)_75%,transparent)] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <MessageCircle aria-hidden className="size-5" />
              {extras.nimantrak.rsvp}
              <span className="sr-only"> (WhatsApp)</span>
            </a>

            <a
              href="/wedding-invitation.pdf"
              download="Sagar-Vina-Wedding-Invitation.pdf"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-accent/45 bg-dark/60 px-6 py-2.5 font-serif text-sm font-bold text-accent transition-colors hover:bg-accent hover:text-on-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download aria-hidden className="size-4" />
              {extras.nimantrak.downloadPdf}
            </a>
          </div>
        </div>

        {/* Closing floral toran & royal peacocks */}
        <div className="mt-1 flex w-full flex-col items-center">
          <MarigoldToran className="w-full max-w-80" />
          <div className="-mt-2 flex w-full items-end justify-center gap-2">
            <Peacock className="h-16 w-20 shrink-0 drop-shadow-md" />
            <p className="text-balance pb-3 font-serif text-lg font-bold text-accent">{extras.nimantrak.closing}</p>
            <Peacock className="h-16 w-20 shrink-0 -scale-x-100 drop-shadow-md" />
          </div>
        </div>
      </FadeUp>

      <div className="h-5 text-accent">
        <PaisleyBand className="h-full w-full" />
      </div>
    </section>
  )
}
