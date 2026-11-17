import { Button } from '@/components/ui/Button'
import { FadeIn, RevealLines } from '@/components/ui/Reveal'

/** Closing call to action for inner pages. No photograph, so the homepage CTA image isn't repeated. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-band-title" className="ground-ivory px-page py-section">
      <div className="grid-editorial items-end gap-y-8">
        <RevealLines id="cta-band-title" lines={['Have a space', 'in mind?']} className="col-span-4 text-display md:col-span-5 lg:col-span-6" />
        <FadeIn className="col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-9">
          <p className="text-body text-ink-muted">
            Whether you&apos;re envisioning a new home or reimagining an existing space, we&apos;d love to hear about it.
          </p>
          <Button href="/contact" className="mt-8">
            Start a project
          </Button>
        </FadeIn>
      </div>
    </section>
  )
}
