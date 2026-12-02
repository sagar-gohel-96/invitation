'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, CalendarDays, Check, ChevronDown, Clock3, Flower2, MapPin, Menu, Music2, X } from 'lucide-react'

const weddingDate = new Date('2027-04-21T00:00:00+05:30')
const photos = [
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85', alt: 'A romantic outdoor wedding ceremony beneath the trees', shape: 'gallery-tall' },
  { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85', alt: 'A joyful wedding celebration with family and friends', shape: '' },
  { src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85', alt: 'A couple celebrating their wedding day', shape: '' },
  { src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85', alt: 'An intimate wedding dinner under warm lights', shape: '' },
  { src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85', alt: 'Elegant details from a garden wedding', shape: 'gallery-wide' },
]
const events = [
  { day: '21', month: 'APR', name: 'The Wedding', time: 'Time to be announced', place: 'Mendarda', note: 'We look forward to celebrating with you' },
]
const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } } }

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15, margin: '-100px' }}>{children}</motion.div>
}

function JourneyVine() {
  const { scrollYProgress } = useScroll()
  const reducedMotion = useReducedMotion()
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
  return <div className="journey-vine" aria-hidden="true"><svg viewBox="0 0 64 1000" preserveAspectRatio="none"><motion.path d="M32 0 C9 70 54 104 30 174 S9 272 32 344 S54 438 31 510 S9 610 32 680 S54 775 31 844 S10 938 32 1000" style={{ pathLength: reducedMotion ? 1 : pathLength }} /><g className="vine-blooms"><circle cx="29" cy="118" r="5"/><circle cx="34" cy="332" r="5"/><circle cx="31" cy="548" r="5"/><circle cx="34" cy="762" r="5"/><circle cx="32" cy="956" r="5"/></g></svg></div>
}

function JourneyDivider() {
  const reducedMotion = useReducedMotion()
  return <motion.div className="journey-divider" aria-hidden="true" initial={reducedMotion ? false : { opacity: 0, scaleX: .35 }} whileInView={{ opacity: 1, scaleX: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: .8, ease: [0.22, 1, 0.36, 1] }}><span /><svg viewBox="0 0 40 32" fill="none"><path d="M20 27c-2-8-9-12-15-12 2 7 7 11 15 12Zm0 0c2-8 9-12 15-12-2 7-7 11-15 12Zm0 0c-6-7-6-14 0-21 6 7 6 14 0 21Z"/><path d="M12 29h16M20 6v21"/></svg><span /></motion.div>
}

function Countdown() {
  const [now, setNow] = useState(weddingDate.getTime())
  useEffect(() => {
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const remaining = Math.max(0, weddingDate.getTime() - now)
  const units = [Math.floor(remaining / 86400000), Math.floor((remaining / 3600000) % 24), Math.floor((remaining / 60000) % 60), Math.floor((remaining / 1000) % 60)]
  return <div className="countdown-grid" aria-label="Countdown to the wedding"><div className="countdown-label">Just a little longer</div>{units.map((value, i) => <div className="countdown-unit" key={i}><span>{String(value).padStart(2, '0')}</span><small>{['days', 'hours', 'minutes', 'seconds'][i]}</small></div>)}</div>
}

type IntroPhase = 'sealed' | 'opening' | 'expanded' | 'leaving' | 'complete'

function IntroCorner({ className }: { className: string }) {
  return (
    <svg className={`intro-corner ${className}`} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M8 112V34Q8 8 34 8h78M18 112V39Q18 18 39 18h73M29 112V45Q29 29 45 29h67" />
      <path d="M8 67c17 0 25-8 25-25 0 17 8 25 25 25-17 0-25 8-25 25 0-17-8-25-25-25Z" />
      <path d="M62 18c0 15 8 23 23 23-15 0-23 8-23 23 0-15-8-23-23-23 15 0 23-8 23-23Z" />
      <circle cx="33" cy="67" r="3" /><circle cx="62" cy="41" r="2.5" />
      <path d="M44 94c12-4 20-12 24-24M20 92c9-2 15-7 19-15M79 18c3 9 9 15 18 18" />
    </svg>
  )
}

function InvitationIntro({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<IntroPhase>('sealed')

  useEffect(() => {
    let timer: number | undefined
    if (phase === 'opening') timer = window.setTimeout(() => setPhase('expanded'), 1500)
    if (phase === 'expanded') timer = window.setTimeout(() => setPhase('leaving'), 3000)
    if (phase === 'leaving') timer = window.setTimeout(() => { setPhase('complete'); onComplete() }, 750)
    return () => { if (timer) window.clearTimeout(timer) }
  }, [phase, onComplete])

  if (phase === 'complete') return null

  return (
    <section className={`invitation-intro intro-${phase}`} role="dialog" aria-modal="true" aria-label="Wedding invitation">
      <div className="intro-frame" aria-hidden="true" />
      <IntroCorner className="corner-tl" /><IntroCorner className="corner-tr" /><IntroCorner className="corner-bl" /><IntroCorner className="corner-br" />
      <svg className="intro-garland" viewBox="0 0 900 150" fill="none" aria-hidden="true">
        <path d="M12 0c20 96 83 110 142 42 54 67 104 77 166 29 57 57 111 62 163 17 58 49 112 42 161-17 57 68 108 58 144-30 35 46 69 56 100 35" />
        <path className="garland-dots" d="M50 44v21m36 28v18m58-17v22m72-58v23m40 22v18m63-12v25m58-40v19m65 17v22m55-25v20m65-28v20m59-43v23m55 15v19m47-65v22m45 23v20" />
        <g className="garland-blossoms"><circle cx="154" cy="42" r="7"/><circle cx="321" cy="71" r="7"/><circle cx="483" cy="88" r="7"/><circle cx="644" cy="71" r="7"/><circle cx="804" cy="39" r="7"/></g>
      </svg>
      <div className="intro-lantern lantern-left" aria-hidden="true"><span /><i /></div><div className="intro-lantern lantern-right" aria-hidden="true"><span /><i /></div>
      <div className="petal-field" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <span className="floating-petal" key={index} />)}</div>
      <div className="intro-kalash" aria-hidden="true"><svg viewBox="0 0 64 40" fill="none"><path d="M32 31c-2-9-10-16-20-16 2 8 8 13 20 16Zm0 0c2-9 10-16 20-16-2 8-8 13-20 16Zm0 0c-7-8-8-17 0-26 8 9 7 18 0 26Zm-15 2h30M25 36h14"/><circle cx="32" cy="6" r="2"/></svg></div>
      <p className="intro-kicker">You are invited</p>
      <button className="envelope-trigger" type="button" onClick={() => { if (phase !== 'sealed') return; if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPhase('complete'); onComplete(); return } setPhase('opening') }} aria-label="Open the wedding invitation" aria-expanded={phase !== 'sealed'} disabled={phase !== 'sealed'}>
        <span className="envelope-shell" aria-hidden="true">
          <span className="envelope-liner" /><span className="envelope-thread" />
          <span className="intro-letter"><span className="letter-eyebrow">THE WEDDING OF</span><strong>Sagar <i>&</i> Vina</strong><span className="letter-date">21 April 2027</span><span className="letter-place">Mendarda</span><span className="letter-continue">Scroll to continue <ArrowDown size={14} /></span></span>
          <span className="envelope-pocket" />
          <span className="envelope-flap" />
          <span className="wax-seal"><span>S <i>&</i> V</span></span>
        </span>
      </button>
      <p className="intro-names">Sagar <i>&</i> Vina</p>
      <p className="intro-details">21 APRIL 2027 <span>·</span> MENDARDA, GUJARAT</p>
      <p className="intro-hint"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 11V5a2 2 0 0 1 4 0v5-2a2 2 0 0 1 4 0v3-1a2 2 0 0 1 4 0v6a6 6 0 0 1-6 6h-1a6 6 0 0 1-4-1.5L5 16a2 2 0 0 1 3-2l2 2" /></svg>Tap to open</p>
    </section>
  )
}

export default function WeddingInvitation() {
  const [introComplete, setIntroComplete] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const body = document.body
    root.style.overflow = introComplete ? '' : 'hidden'
    body.style.overflow = introComplete ? '' : 'hidden'
    return () => {
      root.style.overflow = ''
      body.style.overflow = ''
    }
  }, [introComplete])
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [attending, setAttending] = useState('yes')
  const [formError, setFormError] = useState('')
  const [pageUrl, setPageUrl] = useState('')

  useEffect(() => { setPageUrl(window.location.href) }, [])

  function addToCalendar() {
    const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART;VALUE=DATE:20270421\nDTEND;VALUE=DATE:20270422\nSUMMARY:Sagar & Vina are getting married\nLOCATION:Mendarda, Gujarat, India\nDESCRIPTION:Join us for a day filled with love and celebration.\nEND:VEVENT\nEND:VCALENDAR`
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
    const link = document.createElement('a'); link.href = url; link.download = 'sagar-vina-wedding.ics'; link.click(); URL.revokeObjectURL(url)
  }

  function submitRsvp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    setFormError('')
    setSubmitted(true)
  }

  const navItems = [['Our story', '#story'], ['Celebrations', '#events'], ['Gallery', '#gallery'], ['RSVP', '#rsvp']]

  return (
    <>
      {!introComplete && <InvitationIntro onComplete={() => setIntroComplete(true)} />}
      <main inert={!introComplete} aria-hidden={!introComplete}>
        <JourneyVine />
        <div className="petal-field journey-particles" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <span className="floating-petal" key={index} />)}</div>
        <header className="site-header">
        <a className="brand" href="#home" aria-label="Sagar and Vina, home">S <span>&</span> V<span className="brand-dot">.</span></a>
        <button className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-rsvp" href="#rsvp" onClick={() => setMenuOpen(false)}>Kindly reply <ArrowRight size={14} /></a></nav>
      </header>

      <section className="hero" id="home" aria-label="Wedding invitation">
        <div className="hero-image" role="img" aria-label="A flower-filled wedding mandap with a Ganpati murti, jasmine, roses, and warm lights" />
        <div className="hero-scrim" />
        <div className="hero-content">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="eyebrow hero-eyebrow"><span /> WITH FULL HEARTS & HAPPY TEARS <span /></span>
            <h1>Sagar <i>&</i><br />Vina</h1>
            <p className="hero-tagline">are getting married</p>
            <div className="hero-date"><span>21</span><span className="date-rule" /><span>APRIL<br /><b>2027</b></span></div>
            <a className="hero-scroll" href="#welcome">SCROLL TO EXPLORE <ArrowDown size={14} /></a>
          </motion.div>
        </div>
        <div className="hero-side-note">A DAY TO REMEMBER · MENDARDA, GUJARAT</div>
        <div className="hero-index">01 — 09</div>
      </section>

      <JourneyDivider />
      <section id="welcome" className="welcome section-pad">
        <Reveal className="welcome-copy"><span className="eyebrow">A LITTLE NOTE FROM US</span><h2>Two hearts.<br /><i>One beautiful</i> beginning.</h2><p>With the love and blessings of our families, we invite you to be part of the day we begin our forever. Your presence is the only present we need.</p><div className="signature">With love, <span>Sagar & Vina</span></div></Reveal>
        <Reveal className="welcome-photo"><img src="/images/couple-watercolor.png" alt="Watercolor illustration of a bride in blush pink and a groom in deep blue" /><span className="photo-caption">A little glimpse of our always</span><span className="photo-stamp">SAVE<br />OUR<br />DATE</span></Reveal>
      </section>

      <JourneyDivider />
      <section className="countdown-section"><div className="countdown-flourish" aria-hidden="true">✳</div><Countdown /><p>Until we say <i>“I do”</i></p><button className="text-link" onClick={addToCalendar}><CalendarDays size={15} /> Add to calendar</button></section>

      <JourneyDivider />
      <section className="story-section section-pad" id="story">
        <Reveal className="section-heading"><span className="eyebrow">THE BEGINNING OF OUR ALWAYS</span><h2>How it <i>all began</i></h2><p>Every love story has its own little magic. Here&apos;s ours.</p></Reveal>
        <div className="story-list">
          <Reveal className="story-row"><div className="story-photo"><img src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85" alt="A couple walking together beneath leafy trees" /></div><div className="story-text"><span className="story-number">01 / THE FIRST HELLO</span><h3>A chance meeting,<br /><i>a thousand butterflies.</i></h3><p>Our story is still being written, one cherished moment at a time. We are grateful to have our loved ones alongside us for this next chapter.</p></div></Reveal>
          <Reveal className="story-row story-reverse"><div className="story-photo"><img src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=85" alt="Friends and family celebrating together outdoors" /></div><div className="story-text"><span className="story-number">02 / THE QUESTION</span><h3>One question.<br /><i>One very happy yes.</i></h3><p>Some chapters are too special to hold alone. We look forward to beginning this one together, surrounded by the people who mean the most to us.</p></div></Reveal>
        </div>
      </section>

      <JourneyDivider />
      <section className="events-section section-pad" id="events"><Reveal className="section-heading"><span className="eyebrow">A DAY TO CELEBRATE</span><h2>Meet us <i>there</i></h2><p>We can&apos;t wait to celebrate with you.</p></Reveal><div className="event-grid">{events.map((event, index) => <Reveal key={event.name} className="event-card"><img className="event-illustration" src="/images/haldi-watercolor.png" alt="" /><div className="event-topline"><span>0{index + 1} / CELEBRATION</span><Flower2 size={19} strokeWidth={1.2} /></div><div className="event-date"><span>{event.day}</span><small>{event.month}<br />2027</small></div><h3>{event.name}</h3><p className="event-note">{event.note}</p><div className="event-info"><span><Clock3 />{event.time}</span><span><MapPin />{event.place}</span></div><div className="dress-code">MORE DETAILS <span>Coming soon</span></div></Reveal>)}</div></section>

      <JourneyDivider />
      <section className="venue-section" id="venue"><div className="venue-image"><img src="/images/mandap-watercolor.png" alt="Watercolor illustration of an ornate wedding mandap framed by blush roses and jasmine" /></div><div className="venue-panel"><span className="eyebrow">WHERE THE MAGIC HAPPENS</span><h2>Join us in<br /><i>Mendarda.</i></h2><p className="venue-name">Mendarda, Gujarat</p><p className="venue-address">India</p><a className="button-dark" href="https://maps.google.com/?q=Mendarda%2C+Gujarat%2C+India" target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowRight size={15} /></a><div className="map-card"><iframe title="Map showing Mendarda, Gujarat" src="https://maps.google.com/maps?q=Mendarda%2C%20Gujarat%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="map-label"><MapPin size={14} /> MENDARDA, GUJARAT</div></div></div></section>

      <JourneyDivider />
      <section className="gallery-section section-pad" id="gallery"><Reveal className="section-heading"><span className="eyebrow">LITTLE MOMENTS, BIG MEMORIES</span><h2>A few of <i>our favourites</i></h2><p>Tap any photo for a closer look.</p></Reveal><div className="gallery-grid">{photos.map((photo, index) => <button key={photo.src} className={`gallery-item ${photo.shape}`} onClick={() => setLightbox(index)} aria-label={`Open photo: ${photo.alt}`}><img src={photo.src} alt={photo.alt} loading="lazy" /><span className="gallery-zoom">+</span></button>)}</div></section>

      <JourneyDivider />
      <section className="rsvp-section" id="rsvp"><div className="rsvp-decoration" aria-hidden="true">✳</div><Reveal className="rsvp-inner"><span className="eyebrow">WE SAVED YOU A SEAT</span><h2>Will you be<br /><i>celebrating with us?</i></h2><p className="rsvp-deadline">Kindly reply at your earliest convenience</p>{submitted ? <div className="success-card" role="status"><span className="success-icon"><Check /></span><h3>Your reply is in!</h3><p>Thank you for letting us know. We can&apos;t wait to celebrate with you.</p><span className="signature">All our love, Sagar & Vina</span></div> : <form className="rsvp-form" onSubmit={submitRsvp}>
          <label>Your name<input required name="name" autoComplete="name" placeholder="The name on your invitation" /></label>
          <div className="form-row"><label>Will you join us?<select value={attending} onChange={(e) => setAttending(e.target.value)}><option value="yes">Joyfully accepts</option><option value="no">Regretfully declines</option></select></label>{attending === 'yes' && <label>Number of guests<select name="guests" defaultValue="1"><option value="1">Just me</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option></select></label>}</div>
          {attending === 'yes' && <label>Meal preference<select name="meal" defaultValue="vegetarian"><option value="vegetarian">Vegetarian</option><option value="vegan">Vegan</option><option value="non-vegetarian">Non-vegetarian</option><option value="other">Other / dietary needs</option></select></label>}
          <label>A note for the couple <textarea name="message" rows={3} placeholder="A wish, a song request, or just say hello…" /></label>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <button className="button-dark rsvp-submit" type="submit">SEND YOUR REPLY <ArrowRight size={15} /></button><p className="form-note">Your reply will be shared with the couple.</p>
        </form>}</Reveal></section>

      <JourneyDivider />
      <section className="family-section section-pad"><Reveal><span className="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</span><h2>Our families,<br /><i>our greatest blessing.</i></h2><div className="family-grid"><div><span>THE BRIDE&apos;S FAMILY</span><h3>Vina&apos;s family</h3><p>with love and blessings</p></div><div className="family-amp">&</div><div><span>THE GROOM&apos;S FAMILY</span><h3>Sagar&apos;s family</h3><p>with love and blessings</p></div></div><div className="family-message">Your love, laughter, and blessings are the most cherished part of our day.</div></Reveal></section>

      <JourneyDivider />
      <footer className="site-footer">
        <div className="footer-frame">
          <div className="footer-crest" aria-hidden="true">
            <span />
            <svg viewBox="0 0 64 40" fill="none">
              <path d="M32 31c-2-9-10-16-20-16 2 8 8 13 20 16Zm0 0c2-9 10-16 20-16-2 8-8 13-20 16Zm0 0c-7-8-8-17 0-26 8 9 7 18 0 26Zm-15 2h30M25 36h14" />
              <circle cx="32" cy="6" r="2" />
            </svg>
            <span />
          </div>
          <p className="footer-eyebrow">MADE OF LOVE, SHARED WITH YOU</p>
          <div className="footer-names">Sagar <i>&</i> Vina</div>
          <p className="footer-hashtag">#SagarAndVina2027</p>
          <div className="footer-meta">
            <span>21 April 2027</span>
            <i aria-hidden="true">◆</i>
            <span>Mendarda, Gujarat, India</span>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
            <a href="#home">Back to top</a>
          </nav>
          <a className="whatsapp-link" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent('We are getting married! Join Sagar & Vina on 21 April 2027 in Mendarda. Details: ' + pageUrl)}`}>SHARE THE JOY ON WHATSAPP <ArrowRight size={14} /></a>
        </div>
        <div className="footer-bottom"><span>WITH LOVE, ALWAYS.</span><span>21 · 04 · 2027</span></div>
      </footer>

      <AnimatePresence>{lightbox !== null && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)} role="dialog" aria-modal="true" aria-label="Photo viewer"><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close photo"><X /></button><button className="lightbox-nav lightbox-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + photos.length - 1) % photos.length) }}><ChevronDown /></button><img src={photos[lightbox].src} alt={photos[lightbox].alt} onClick={(e) => e.stopPropagation()} /><button className="lightbox-nav lightbox-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % photos.length) }}><ChevronDown /></button><span className="lightbox-count">{String(lightbox + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span></motion.div>}</AnimatePresence>
      </main>
    </>
  )
}
