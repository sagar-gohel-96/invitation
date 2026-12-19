'use client'

import { MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import type { ReactNode } from 'react'
import { HeroSection } from './hero-section'
import { MusicToggle } from './music-toggle'
import { ThemeSwitcher } from './theme-switcher'
import { WelcomeCurtain } from './welcome-curtain'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] mx-auto h-0.5 max-w-[480px] origin-left bg-accent shadow-[0_0_8px_var(--accent)]"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

/** Drifts every `.jaali` lattice slower than the page by feeding a shared CSS variable. */
function PatternParallax() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => {
    if (reduce) return
    document.documentElement.style.setProperty('--jaali-shift', `${(y * 0.25).toFixed(1)}px`)
  })
  return null
}

export function InvitationExperience({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <PatternParallax />
      <main className="mx-auto w-full max-w-[480px] overflow-hidden bg-cream shadow-2xl">
        <HeroSection />
        {children}
      </main>
      <WelcomeCurtain />
      <ThemeSwitcher />
      <MusicToggle />
    </MotionConfig>
  )
}
