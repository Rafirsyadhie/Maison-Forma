import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import { preconnect } from 'react-dom'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MotionProvider } from '@/components/MotionProvider'
import '@/styles/globals.css'

// Both are variable fonts: one file per style instead of one per weight. Self-hosted at build time.
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-cormorant',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
// Maison Forma is fictional, so search indexing stays off unless a deployment opts in.
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Maison Forma · Architecture and Interior Design',
    template: '%s · Maison Forma',
  },
  description:
    'Maison Forma is a conceptual architecture and interior design studio in Jakarta, presented as a design portfolio piece. Spaces shaped with intention.',
  robots: allowIndexing ? undefined : { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: '#f3efe8',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  // Every photograph is served by Unsplash's CDN; opening the connection early shortens the hero's LCP.
  preconnect('https://images.unsplash.com')
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        {/* Scroll reveals start hidden through Motion's inline styles; without JavaScript, show everything. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: '<style>[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}</style>',
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only text-small focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-ground"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  )
}
