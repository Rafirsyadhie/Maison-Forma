import type { Metadata } from 'next'
import { TextLink } from '@/components/ui/TextLink'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="px-page flex min-h-[60svh] flex-col justify-center py-section">
      <p className="text-meta tracking-[0.06em] text-ink-muted uppercase">404</p>
      <h1 id="not-found-title" className="mt-6 text-display">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-6 max-w-[44ch] text-lead text-ink-muted">The address may be mistyped, or the page may have moved.</p>
      <TextLink href="/" className="mt-10 self-start">
        Back to the homepage
      </TextLink>
    </section>
  )
}
