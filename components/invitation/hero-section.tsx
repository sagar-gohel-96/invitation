'use client'

import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { BrassDiya } from '@/components/assets/brass-diya'
import { GoldSparkles } from '@/components/assets/gold-sparkles'
import { JharokhaGanesh } from '@/components/assets/jharokha-ganesh'
import { MarigoldToran } from '@/components/assets/marigold-toran'
import { Peacock } from '@/components/assets/peacock'
import { TempleBell } from '@/components/assets/temple-bell'
import { WaveDivider } from '@/components/assets/wave-divider'
import { content } from '@/lib/content'
import { extras } from '@/lib/invitation-extras'
import { Emblem, TicketBadge } from './primitives'

const reveal = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.45 + i * 0.14, duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

function ScrollHint() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(true)
  useMotionValueEvent(scrollY, 'change', (y) => setVisible(y < 40))

  return (
    <motion.div
      aria-hidden
      className="absolute inset-x-0 bottom-14 z-20 flex justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.4, delay: visible ? 1.5 : 0 }}
    >
      <motion.div
        className="flex flex-col items-center gap-0.5 rounded-full border border-accent/25 bg-dark/50 px-3.5 py-1.5 text-accent backdrop-blur-sm"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-xs font-medium tracking-wide">{extras.hero.scrollHint}</span>
        <ChevronDown className="size-4" />
      </motion.div>
    </motion.div>
  )
}

export function HeroSection() {
  const { hero } = content

  return (
    <header className="jaali jaali-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-dark">
      {/* Soft top-center ambient gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_18%,transparent)_0%,transparent_68%)]"
      />
      <GoldSparkles />

      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 z-20"
        initial={{ y: '-110%' }}
        animate={{ y: '0%' }}
        transition={{ type: 'spring', stiffness: 65, damping: 13, delay: 0.25 }}
      >
        <MarigoldToran className="w-full" />
      </motion.div>

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 pb-32 pt-24">
        <motion.div custom={0} variants={reveal} initial="hidden" animate="show" className="relative w-[84%]">
          {/* Modern double-hairline royal arch card */}
          <div className="arch-tall relative border border-accent/55 bg-dark-card/55 p-1.5 shadow-[0_24px_60px_-18px_var(--card-shadow),0_0_48px_-16px_color-mix(in_srgb,var(--accent)_45%,transparent)] backdrop-blur-md">
            <div className="arch-tall relative flex flex-col items-center gap-4 overflow-hidden border border-accent/30 bg-gradient-to-b from-dark-card/85 via-dark/70 to-dark-card/90 px-5 pb-9 pt-10 text-center">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/65 to-transparent"
              />

              <JharokhaGanesh className="h-32 w-28 drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]" />
              <span className="sr-only">શ્રી ગણેશ</span>

              <motion.div custom={1} variants={reveal} initial="hidden" animate="show" className="flex flex-col items-center gap-1">
                <span className="text-[11px] font-medium tracking-[0.26em] text-accent/75">॥ શ્રી ગણેશાય નમઃ ॥</span>
                <h1 className="shimmer-text font-serif text-5xl font-bold leading-tight">{hero.title}</h1>
              </motion.div>

              <motion.div custom={2} variants={reveal} initial="hidden" animate="show">
                <TicketBadge>{hero.date}</TicketBadge>
              </motion.div>

              <motion.div custom={3} variants={reveal} initial="hidden" animate="show" className="flex w-full flex-col items-center gap-3 pt-1">
                <p className="font-serif text-3xl font-bold tracking-wide text-on-dark drop-shadow-sm">{hero.groom}</p>
                <Emblem tone="dark" />
                <p className="font-serif text-3xl font-bold tracking-wide text-on-dark drop-shadow-sm">{hero.bride}</p>
              </motion.div>
            </div>
          </div>

          <TempleBell className="absolute left-[13%] top-7 h-18 w-8 text-accent" />
          <TempleBell className="absolute right-[13%] top-7 h-18 w-8 text-accent" delay={0.8} />
          <BrassDiya className="absolute -left-10 bottom-1 h-14 w-12" />
          <BrassDiya className="absolute -right-10 bottom-1 h-14 w-12" />
        </motion.div>
      </div>

      <Peacock className="absolute bottom-9 left-0 z-10 h-20 w-24 drop-shadow-md" />
      <Peacock className="absolute bottom-9 right-0 z-10 h-20 w-24 -scale-x-100 drop-shadow-md" />
      <ScrollHint />
      <WaveDivider fill="cream" className="relative z-10" />
    </header>
  )
}
