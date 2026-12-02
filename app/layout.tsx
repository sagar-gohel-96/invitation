import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sagar & Vina — 21 April 2027',
  description: 'Join Sagar and Vina for a joyful wedding celebration in Mendarda, Gujarat, on 21 April 2027.',
  generator: 'v0.app',
  openGraph: {
    title: 'Sagar & Vina — 21 April 2027',
    description: 'Join Sagar and Vina for a joyful wedding celebration in Mendarda, Gujarat, on 21 April 2027.',
    type: 'website',
    images: [
      {
        url: '/images/og-preview.jpg',
        width: 1200,
        height: 630,
        alt: 'Sagar & Vina Wedding Invitation — 21 April 2027, Mendarda, Gujarat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sagar & Vina — 21 April 2027',
    description: 'Join Sagar and Vina for a joyful wedding celebration in Mendarda, Gujarat, on 21 April 2027.',
    images: ['/images/og-preview.jpg'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
