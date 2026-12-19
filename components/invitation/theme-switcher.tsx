'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, Palette, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export type ThemeId =
  | 'emerald'
  | 'maroon'
  | 'peacock'
  | 'plum'
  | 'sandalwood'
  | 'ivory'
  | 'rosewater'
  | 'celadon'

type ThemeOption = {
  id: ThemeId
  mode: 'dark' | 'light'
  name: string
  subtitle: string
  swatches: [string, string, string]
}

const THEMES: ThemeOption[] = [
  {
    id: 'emerald',
    mode: 'dark',
    name: 'Royal Emerald',
    subtitle: 'પન્ના અને સુવર્ણ · Classic Jade',
    swatches: ['#0f2a24', '#e6c27a', '#f6f1e4'],
  },
  {
    id: 'maroon',
    mode: 'dark',
    name: 'Shahi Maroon',
    subtitle: 'રાજવાડી મરૂન · Baraat Velvet',
    swatches: ['#2c0d16', '#e8c57c', '#faf3ea'],
  },
  {
    id: 'peacock',
    mode: 'dark',
    name: 'Peacock Sapphire',
    subtitle: 'મયૂર નીલમ · Midnight Blue',
    swatches: ['#0e1c32', '#ecc982', '#f8f4eb'],
  },
  {
    id: 'plum',
    mode: 'dark',
    name: 'Rosewood Plum',
    subtitle: 'ગુલાબી જામલી · Lotus Wine',
    swatches: ['#291322', '#ecc48b', '#fbf4f0'],
  },
  {
    id: 'sandalwood',
    mode: 'dark',
    name: 'Sandalwood Bronze',
    subtitle: 'ચંદન હવેલી · Warm Sandstone',
    swatches: ['#221912', '#e8c47a', '#faf4e8'],
  },
  {
    id: 'ivory',
    mode: 'light',
    name: 'Ivory Sandstone',
    subtitle: 'હવેલી આઇવરી · Silk & Bronze',
    swatches: ['#f5ecdc', '#8c5f18', '#fffdf8'],
  },
  {
    id: 'rosewater',
    mode: 'light',
    name: 'Rosewater Blush',
    subtitle: 'ગુલાબ કમળ · Lotus & Sindoor',
    swatches: ['#faecea', '#8a243b', '#fffbfa'],
  },
  {
    id: 'celadon',
    mode: 'light',
    name: 'Mint Celadon',
    subtitle: 'પિસ્તા રેશમ · Jade Parchment',
    swatches: ['#ebf2eb', '#1d5a45', '#fbfcfa'],
  },
]

const STORAGE_KEY = 'invitation-theme'

function isValidTheme(value: string | null): value is ThemeId {
  return THEMES.some((t) => t.id === value)
}

function applyTheme(id: ThemeId) {
  if (id === 'emerald') {
    document.documentElement.removeAttribute('data-theme')
  } else {
    document.documentElement.setAttribute('data-theme', id)
  }
}

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<ThemeId>('emerald')
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const fromUrl = params.get('theme')
    const fromStorage = window.localStorage.getItem(STORAGE_KEY)
    const initial = isValidTheme(fromUrl) ? fromUrl : isValidTheme(fromStorage) ? fromStorage : 'emerald'
    setActive(initial)
    applyTheme(initial)
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const selectTheme = (id: ThemeId) => {
    setActive(id)
    applyTheme(id)
    window.localStorage.setItem(STORAGE_KEY, id)
    const url = new URL(window.location.href)
    if (id === 'emerald') {
      url.searchParams.delete('theme')
    } else {
      url.searchParams.set('theme', id)
    }
    window.history.replaceState({}, '', url.toString())
  }

  const currentTheme = THEMES.find((t) => t.id === active) ?? THEMES[0]
  const darkThemes = THEMES.filter((t) => t.mode === 'dark')
  const lightThemes = THEMES.filter((t) => t.mode === 'light')

  const renderGroup = (heading: string, items: ThemeOption[]) => (
    <div className="flex flex-col gap-1">
      <span className="px-1.5 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-accent/80">{heading}</span>
      {items.map((theme) => {
        const selected = theme.id === active
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => selectTheme(theme.id)}
            aria-pressed={selected}
            className={cn(
              'flex w-full items-center gap-2.5 rounded-xl border px-2.5 py-1.5 text-left transition-all',
              selected
                ? 'border-accent bg-accent/15 shadow-[0_2px_8px_-4px_var(--accent)]'
                : 'border-transparent bg-dark-card/55 hover:border-accent/35 hover:bg-dark-card',
            )}
          >
            <span className="flex shrink-0 -space-x-1.5" aria-hidden>
              {theme.swatches.map((hex, idx) => (
                <span
                  key={idx}
                  className="size-4 rounded-full border border-accent/40 shadow-sm"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block truncate font-serif text-sm font-bold leading-tight text-on-dark">
                {theme.name}
              </span>
              <span className="block truncate text-[10px] text-on-dark/65">{theme.subtitle}</span>
            </span>

            {selected && (
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                <Check className="size-3" strokeWidth={3} />
              </span>
            )}
          </button>
        )
      })}
    </div>
  )

  return (
    <div ref={containerRef} className="fixed bottom-5 left-5 z-50 min-[480px]:left-[calc(50%-240px+1.25rem)]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Color theme options"
            className="mb-3 w-[276px] overflow-hidden rounded-2xl border border-accent/45 bg-dark/95 p-2.5 text-on-dark shadow-[0_8px_24px_-10px_var(--card-shadow)] backdrop-blur-lg"
          >
            <div className="mb-1.5 flex items-center justify-between border-b border-accent/20 px-1.5 pb-2">
              <div className="flex items-center gap-1.5">
                <Palette className="size-3.5 text-accent" aria-hidden />
                <span className="text-xs font-bold tracking-wide text-accent">રંગ થીમ · Color Palette</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close color options"
                className="rounded-full p-1 text-on-dark/70 transition-colors hover:bg-accent/15 hover:text-accent"
              >
                <X className="size-3.5" />
              </button>
            </div>

            <div className="no-scrollbar flex max-h-[65svh] flex-col gap-2 overflow-y-auto">
              {renderGroup('Royal Dark', darkThemes)}
              {renderGroup('Royal Light', lightThemes)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Switch color theme"
        className="flex h-12 items-center gap-2 rounded-full border-2 border-accent bg-dark/95 px-3.5 text-xs font-semibold text-accent shadow-[0_4px_14px_-4px_color-mix(in_srgb,var(--accent)_30%,transparent)] backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span className="flex -space-x-1" aria-hidden>
          <span className="size-3.5 rounded-full border border-accent/50" style={{ backgroundColor: currentTheme.swatches[0] }} />
          <span className="size-3.5 rounded-full border border-accent/50" style={{ backgroundColor: currentTheme.swatches[1] }} />
        </span>
        <span className="tracking-wide">{currentTheme.name.split(' ')[0]}</span>
      </button>
    </div>
  )
}
