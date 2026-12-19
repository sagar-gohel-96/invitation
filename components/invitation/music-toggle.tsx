'use client'

import { useEffect, useRef, useState } from 'react'

const BARS = [0, 0.25, 0.1, 0.35]

type NoteEvent = {
  /** Offset in beats from loop start */
  beat: number
  /** Frequency in Hz */
  freq: number
  /** Duration in beats */
  dur: number
}

// "Din Shagna Da" — gentle instrumental arrangement in D Major (~72 BPM)
const BEAT_SEC = 0.78
const LOOP_BEATS = 32

// Frequencies in D Major
const N = {
  D3: 146.83,
  E3: 164.81,
  Fs3: 185.0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  Cs4: 277.18,
  D4: 293.66,
  E4: 329.63,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  Cs5: 554.37,
  D5: 587.33,
} as const

const MELODY: NoteEvent[] = [
  // Phrase 1: "Din shagna da chadheya"
  { beat: 0.0, freq: N.Fs4, dur: 0.9 },
  { beat: 1.0, freq: N.Fs4, dur: 0.6 },
  { beat: 1.65, freq: N.G4, dur: 0.7 },
  { beat: 2.4, freq: N.Fs4, dur: 0.8 },
  { beat: 3.3, freq: N.E4, dur: 0.8 },
  { beat: 4.2, freq: N.D4, dur: 0.9 },
  { beat: 5.2, freq: N.E4, dur: 2.2 },

  // Phrase 2: "Aao sakhiyon ni vehda sajeya"
  { beat: 8.0, freq: N.E4, dur: 0.7 },
  { beat: 8.75, freq: N.Fs4, dur: 0.75 },
  { beat: 9.55, freq: N.G4, dur: 0.8 },
  { beat: 10.4, freq: N.A4, dur: 1.1 },
  { beat: 11.6, freq: N.G4, dur: 0.75 },
  { beat: 12.4, freq: N.Fs4, dur: 0.8 },
  { beat: 13.25, freq: N.E4, dur: 0.85 },
  { beat: 14.2, freq: N.D4, dur: 1.5 },

  // Phrase 3: "Haan... mera sajan mileya"
  { beat: 16.0, freq: N.A4, dur: 1.1 },
  { beat: 17.2, freq: N.B4, dur: 0.85 },
  { beat: 18.1, freq: N.A4, dur: 0.85 },
  { beat: 19.0, freq: N.G4, dur: 0.8 },
  { beat: 19.85, freq: N.Fs4, dur: 0.9 },
  { beat: 20.8, freq: N.E4, dur: 0.9 },
  { beat: 21.8, freq: N.D4, dur: 1.8 },

  // Phrase 4: Gentle refrain back to D
  { beat: 24.0, freq: N.Fs4, dur: 0.8 },
  { beat: 24.85, freq: N.G4, dur: 0.8 },
  { beat: 25.7, freq: N.A4, dur: 1.0 },
  { beat: 26.8, freq: N.Fs4, dur: 0.8 },
  { beat: 27.65, freq: N.E4, dur: 0.85 },
  { beat: 28.6, freq: N.D4, dur: 2.8 },
]

const CHORDS: { beat: number; notes: number[] }[] = [
  { beat: 0, notes: [N.D3, N.A3, N.Fs4] },
  { beat: 4, notes: [N.E3, N.B3, N.E4] },
  { beat: 8, notes: [N.G3, N.D4, N.B4] },
  { beat: 12, notes: [N.A3, N.E4, N.Cs5] },
  { beat: 16, notes: [N.G3, N.D4, N.B4] },
  { beat: 20, notes: [N.D3, N.A3, N.Fs4] },
  { beat: 24, notes: [N.E3, N.B3, N.G4] },
  { beat: 28, notes: [N.D3, N.A3, N.D4] },
]

function playFluteNote(ctx: AudioContext, dest: AudioNode, startTime: number, freq: number, durSec: number) {
  const osc1 = ctx.createOscillator()
  const osc2 = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const env = ctx.createGain()
  const vibrato = ctx.createOscillator()
  const vibratoGain = ctx.createGain()

  osc1.type = 'sine'
  osc1.frequency.setValueAtTime(freq, startTime)
  osc2.type = 'triangle'
  osc2.frequency.setValueAtTime(freq * 2, startTime)

  // Soft breath vibrato
  vibrato.frequency.value = 4.6
  vibratoGain.gain.setValueAtTime(0, startTime)
  vibratoGain.gain.linearRampToValueAtTime(3.2, startTime + Math.min(0.25, durSec * 0.4))
  vibrato.connect(vibratoGain)
  vibratoGain.connect(osc1.frequency)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(1750, startTime)

  const osc2Gain = ctx.createGain()
  osc2Gain.gain.value = 0.14

  const attack = Math.min(0.09, durSec * 0.25)
  const release = Math.min(0.28, durSec * 0.35)
  env.gain.setValueAtTime(0.0001, startTime)
  env.gain.linearRampToValueAtTime(0.16, startTime + attack)
  env.gain.setValueAtTime(0.14, Math.max(startTime + attack, startTime + durSec - release))
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + durSec + 0.08)

  osc1.connect(filter)
  osc2.connect(osc2Gain).connect(filter)
  filter.connect(env).connect(dest)

  const stopAt = startTime + durSec + 0.12
  osc1.start(startTime)
  osc2.start(startTime)
  vibrato.start(startTime)
  osc1.stop(stopAt)
  osc2.stop(stopAt)
  vibrato.stop(stopAt)
}

function playPluckNote(ctx: AudioContext, dest: AudioNode, startTime: number, freq: number) {
  const osc = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const env = ctx.createGain()

  osc.type = 'triangle'
  osc.frequency.setValueAtTime(freq, startTime)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(1300, startTime)

  env.gain.setValueAtTime(0.0001, startTime)
  env.gain.linearRampToValueAtTime(0.055, startTime + 0.02)
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.8)

  osc.connect(filter).connect(env).connect(dest)
  osc.start(startTime)
  osc.stop(startTime + 1.85)
}

/*
 * Plays a soft synthesized instrumental of "Din Shagna Da" (flute melody + plucked harp chords)
 * so no external audio file is required. To use an MP3 instead, place it in `public/audio/` and
 * swap this engine for an `<audio>` element.
 */
export function MusicToggle() {
  const ctxRef = useRef<AudioContext | null>(null)
  const loopTimerRef = useRef<number | null>(null)
  const [playing, setPlaying] = useState(false)

  const stopAudio = async () => {
    if (loopTimerRef.current !== null) {
      window.clearInterval(loopTimerRef.current)
      loopTimerRef.current = null
    }
    if (ctxRef.current) {
      await ctxRef.current.close()
      ctxRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      void stopAudio()
    }
  }, [])

  const start = () => {
    const ctx = new AudioContext()
    const master = ctx.createGain()
    master.gain.setValueAtTime(0, ctx.currentTime)
    master.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.8)
    master.connect(ctx.destination)

    // Warm hall-like echo bus
    const delay = ctx.createDelay(1.0)
    delay.delayTime.value = 0.32
    const delayFilter = ctx.createBiquadFilter()
    delayFilter.type = 'lowpass'
    delayFilter.frequency.value = 1500
    const feedback = ctx.createGain()
    feedback.gain.value = 0.28
    const wet = ctx.createGain()
    wet.gain.value = 0.3

    delay.connect(delayFilter)
    delayFilter.connect(feedback)
    feedback.connect(delay)
    delayFilter.connect(wet)
    wet.connect(master)

    const bus = ctx.createGain()
    bus.connect(master)
    bus.connect(delay)

    const schedulePhrase = (origin: number) => {
      for (const note of MELODY) {
        playFluteNote(ctx, bus, origin + note.beat * BEAT_SEC, note.freq, note.dur * BEAT_SEC)
      }
      for (const chord of CHORDS) {
        chord.notes.forEach((freq, idx) => {
          playPluckNote(ctx, bus, origin + chord.beat * BEAT_SEC + idx * 0.14, freq)
        })
      }
    }

    const loopSec = LOOP_BEATS * BEAT_SEC
    let nextOrigin = ctx.currentTime + 0.08
    schedulePhrase(nextOrigin)
    nextOrigin += loopSec

    loopTimerRef.current = window.setInterval(() => {
      if (!ctxRef.current) return
      if (ctx.currentTime + 3.0 >= nextOrigin) {
        schedulePhrase(nextOrigin)
        nextOrigin += loopSec
      }
    }, 500)

    ctxRef.current = ctx
  }

  const toggle = async () => {
    if (playing) {
      await stopAudio()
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
      aria-label={playing ? 'દિન શગના દા સંગીત બંધ કરો' : 'દિન શગના દા સંગીત ચાલુ કરો'}
      title="Din Shagna Da"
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
