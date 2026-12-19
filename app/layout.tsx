import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Great_Vibes, Noto_Sans_Gujarati, Noto_Serif_Gujarati } from 'next/font/google'
import { content } from '@/lib/content'
import './globals.css'

const notoGujarati = Noto_Sans_Gujarati({
  subsets: ['gujarati', 'latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-gujarati',
  display: 'swap',
})

const notoSerifGujarati = Noto_Serif_Gujarati({
  subsets: ['gujarati', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-serif-gujarati',
  display: 'swap',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
})

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0F2A24',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="gu"
      suppressHydrationWarning
      className={`${notoGujarati.variable} ${notoSerifGujarati.variable} ${greatVibes.variable} bg-background`}
    >
      <body className="antialiased" suppressHydrationWarning>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
