import { TextLink } from '@/components/ui/TextLink'

// TODO(phase-3): every route using this component is replaced by its real page in Phase 3.
/** Honest stand-in so navigation never points at a missing page while the inner pages are being built. */
export function PendingPage({ title, eyebrow = 'In progress' }: { title: string; eyebrow?: string }) {
  return (
    <section aria-labelledby="pending-title" className="px-page flex min-h-[60svh] flex-col justify-center py-section">
      <p className="text-meta tracking-[0.06em] text-ink-muted uppercase">{eyebrow}</p>
      <h1 id="pending-title" className="mt-6 max-w-[18ch] text-display">
        {title}
      </h1>
      <p className="mt-6 max-w-[48ch] text-lead text-ink-muted">
        This page is being designed and arrives in the next build phase.
      </p>
      <TextLink href="/" className="mt-10 self-start">
        Back to the homepage
      </TextLink>
    </section>
  )
}
