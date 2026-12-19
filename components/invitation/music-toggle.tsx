'use client'

import { useRef, useState } from 'react'

const BARS = [0, 0.25, 0.1, 0.35]

/*
 * Plays a soft synthesized tanpura-style drone (Sa–Pa–Sa) so no audio file is
 * required. To use a real track, swap this for an <audio> element.
 */
export function MusicToggle() {
  const ctxRef = useRef<AudioContext | null>(null)
  const [playing, setPlaying] = useState(false)

  const start = () => {
    const ctx = new AudioContext()
    const master = ctx.createGain()
    master.gain.setValueAtTime(0, ctx.currentTime)
    master.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1.5)
    master.connect(ctx.destination)

    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.value = 0.25
    lfoGain.gain.value = 0.02
    lfo.connect(lfoGain).connect(master.gain)
    lfo.start()

    for (const freq of [130.81, 196, 261.63]) {
      const osc = ctx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.value = freq
      osc.connect(master)
      osc.start()
    }
    ctxRef.current = ctx
  }

  const toggle = async () => {
    if (playing) {
      await ctxRef.current?.close()
      ctxRef.current = null
      setPlaying(false)
    } else {
      start()
      setPlaying(true)
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો'}
      className="fixed bottom-5 right-5 z-50 flex size-12 items-center justify-center rounded-full border-2 border-accent bg-dark shadow-[0_4px_14px_-4px_color-mix(in_srgb,var(--accent)_30%,transparent)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent min-[480px]:right-[calc(50%-240px+1.25rem)]"
    >
      <span aria-hidden className="flex h-4 items-end gap-[3px]">
        {BARS.map((delay, i) => (
          <span
            key={i}
            className={playing ? 'eq-bar h-4 w-[3px] rounded-full bg-accent' : 'h-4 w-[3px] origin-bottom scale-y-[0.3] rounded-full bg-accent'}
            style={playing ? { animationDelay: `${delay}s` } : undefined}
          />
        ))}
      </span>
    </button>
  )
}
