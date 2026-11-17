import { Button } from '@/components/ui/Button'
import { Plate } from '@/components/ui/Plate'
import { FadeIn, RevealLines } from '@/components/ui/Reveal'
import { photo } from '@/data/photos'

/** Warm Ivory ground, large type on the left, a wide photograph bleeding right with a restrained parallax. */
export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-title" className="ground-ivory pl-page grid items-center gap-y-12 py-section lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
      <div className="pr-page lg:col-span-5 lg:pr-0">
        <RevealLines id="contact-cta-title" lines={['Have a space', 'in mind?']} className="text-display" />
        <FadeIn>
          <p className="mt-8 max-w-[38ch] text-lead text-ink-muted">
            Whether you&apos;re envisioning a new home or reimagining an existing space, we&apos;d love to hear about it.
          </p>
          <Button href="/contact" className="mt-10">
            Start a project
          </Button>
        </FadeIn>
      </div>
      <Plate
        parallax
        image={photo('contact-cta', 'Low timber-clad house at the end of a straight wooden walkway across a lawn.')}
        ratio="3/2"
        sizes="(width >= 64rem) 58vw, 100vw"
        label="Plate 03"
        caption="Arrival, timber walkway"
        className="pr-page lg:col-span-7 lg:pr-0"
      />
    </section>
  )
}
