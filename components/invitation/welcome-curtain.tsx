'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const CURTAIN_FOLDS = [
  'linear-gradient(90deg,',
  '  color-mix(in srgb, var(--dark) 74%, black) 0%,',
  '  var(--dark-card) 8%,',
  '  color-mix(in srgb, var(--dark-card) 92%, white) 13%,',
  '  color-mix(in srgb, var(--dark) 76%, black) 22%,',
  '  var(--dark) 28%,',
  '  color-mix(in srgb, var(--dark-card) 92%, white) 36%,',
  '  color-mix(in srgb, var(--dark) 74%, black) 46%,',
  '  var(--dark-card) 55%,',
  '  color-mix(in srgb, var(--dark-card) 90%, white) 61%,',
  '  color-mix(in srgb, var(--dark) 76%, black) 71%,',
  '  var(--dark-card) 80%,',
  '  color-mix(in srgb, var(--dark-card) 93%, white) 86%,',
  '  color-mix(in srgb, var(--dark) 78%, black) 95%,',
  '  var(--dark-card) 100%',
  ')',
].join(' ')

const CURTAIN_SHEEN =
  'linear-gradient(180deg, rgba(0,0,0,0.22) 0%, transparent 18%, transparent 78%, rgba(0,0,0,0.26) 100%)'

function CurtainValance({ opening }: { opening: boolean }) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-30"
      initial={{ y: '0%', opacity: 1 }}
      animate={opening ? { y: '-115%', opacity: 0 } : { y: '0%', opacity: 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg viewBox="0 0 480 86" preserveAspectRatio="none" className="block h-[74px] w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
        <defs>
          <linearGradient id="curtain-rod-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Left & right draped swags */}
        <path
          d="M0 0 H480 V38 Q420 76 360 44 Q300 76 240 28 Q180 76 120 44 Q60 76 0 38 Z"
          fill="var(--dark-card)"
        />
        <path
          d="M0 0 H480 V26 Q420 62 360 32 Q300 62 240 18 Q180 62 120 32 Q60 62 0 26 Z"
          fill="var(--dark)"
          opacity="0.72"
        />

        {/* Delicate curved pleat lines on swag */}
        <path
          d="M12 22 Q60 54 112 28 M128 28 Q180 54 232 16 M248 16 Q300 54 352 28 M368 28 Q420 54 468 22"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Gold zari scalloped trim */}
        <path
          d="M0 38 Q60 76 120 44 Q180 76 240 28 Q300 76 360 44 Q420 76 480 38"
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.85"
          strokeWidth="1.8"
        />

        {/* Minimalist antique gold curtain rod */}
        <rect x="0" y="3" width="480" height="3.5" fill="url(#curtain-rod-gold)" />
        <circle cx="10" cy="4.75" r="4" fill="var(--accent)" />
        <circle cx="470" cy="4.75" r="4" fill="var(--accent)" />
      </svg>
    </motion.div>
  )
}

export function WelcomeCurtain() {
  const [opening, setOpening] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (dismissed) return
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    const timer = window.setTimeout(() => {
      if (reduce) {
        setDismissed(true)
      } else {
        setOpening(true)
      }
    }, 3000)

    return () => {
      window.clearTimeout(timer)
      document.documentElement.style.overflow = prev
    }
  }, [dismissed, reduce])

  if (dismissed) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sagar and Vina Wedding Invitation"
      className="fixed inset-0 z-[80] flex justify-center bg-black/50 backdrop-blur-[2px]"
    >
      <div className="relative h-full w-full max-w-[480px] overflow-hidden shadow-2xl">
        <CurtainValance opening={opening} />

        {/* Left pleated drape panel */}
        <motion.div
          aria-hidden
          className="absolute inset-y-0 -left-4 z-10 w-[calc(50%+16px)] origin-top-left border-r-2 border-accent/70 shadow-[12px_0_32px_rgba(0,0,0,0.45)]"
          style={{ backgroundImage: `${CURTAIN_SHEEN}, ${CURTAIN_FOLDS}` }}
          initial={{ x: '0%', skewY: 0, scaleX: 1 }}
          animate={opening ? { x: '-102%', skewY: -2, scaleX: 0.78 } : { x: '0%', skewY: 0, scaleX: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => {
            if (opening) setDismissed(true)
          }}
        >
          {/* Gold inner embroidered trim */}
          <div className="absolute inset-y-0 right-2.5 w-px bg-accent/45" />
          <div className="absolute inset-y-0 right-4 w-px border-r border-dotted border-accent/35" />
        </motion.div>

        {/* Right pleated drape panel */}
        <motion.div
          aria-hidden
          className="absolute inset-y-0 -right-4 z-10 w-[calc(50%+16px)] origin-top-right border-l-2 border-accent/70 shadow-[-12px_0_32px_rgba(0,0,0,0.45)]"
          style={{ backgroundImage: `${CURTAIN_SHEEN}, ${CURTAIN_FOLDS}` }}
          initial={{ x: '0%', skewY: 0, scaleX: 1 }}
          animate={opening ? { x: '102%', skewY: 2, scaleX: 0.78 } : { x: '0%', skewY: 0, scaleX: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Gold inner embroidered trim */}
          <div className="absolute inset-y-0 left-2.5 w-px bg-accent/45" />
          <div className="absolute inset-y-0 left-4 w-px border-l border-dotted border-accent/35" />
        </motion.div>

        {/* Minimal centered cursive bride & groom monogram */}
        <AnimatePresence>
          {!opening && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="relative z-20 flex h-full flex-col items-center justify-center px-8 pt-6 text-center"
            >
              {/* Subtle translucent backing so monogram reads crisply over curtain folds */}
              <motion.div
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex size-40 items-center justify-center rounded-full bg-dark/65 shadow-[0_14px_40px_-10px_var(--card-shadow)] backdrop-blur-md"
              >
                <svg viewBox="0 0 160 160" fill="none" aria-hidden className="absolute inset-0 size-full text-accent">
                  <motion.circle
                    cx={80}
                    cy={80}
                    r={74}
                    stroke="currentColor"
                    strokeOpacity={0.6}
                    strokeWidth={1}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <circle cx={80} cy={80} r={67} stroke="currentColor" strokeOpacity={0.25} strokeWidth={0.75} strokeDasharray="2 4" />
                  <path d="M80 2 L82.5 6 L80 10 L77.5 6 Z" fill="currentColor" fillOpacity={0.85} />
                  <path d="M80 150 L82.5 154 L80 158 L77.5 154 Z" fill="currentColor" fillOpacity={0.85} />
                </svg>

                <span className="relative flex items-baseline gap-1.5 font-cursive text-5xl tracking-normal text-accent drop-shadow-sm">
                  <span>S</span>
                  <span className="text-3xl text-on-dark/85">&amp;</span>
                  <span>V</span>
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 flex flex-col items-center gap-2 rounded-2xl bg-dark/55 px-6 py-2.5 backdrop-blur-sm"
              >
                <p className="font-cursive text-4xl leading-tight text-on-dark">
                  Sagar <span className="text-accent">&amp;</span> Vina
                </p>
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-8 bg-gradient-to-r from-transparent to-accent/70" />
                  <span className="font-serif text-xs tracking-[0.22em] text-accent">શુભ વિવાહ</span>
                  <span className="h-px w-8 bg-gradient-to-l from-transparent to-accent/70" />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
