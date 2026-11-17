import { Plate } from '@/components/ui/Plate'
import { FadeIn, RevealLines } from '@/components/ui/Reveal'
import { TextLink } from '@/components/ui/TextLink'
import { photo } from '@/data/photos'

/** Tall photograph on the left, text set low on the right so the two columns meet at the bottom edge. */
export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="px-page py-section">
      <div className="grid-editorial items-end gap-y-12">
        <Plate
          reveal
          image={photo('philosophy', 'Beige stone panels on a building facade, with sharp vertical shadows between them.')}
          ratio="3/4"
          sizes="(width >= 64rem) 33vw, (width >= 48rem) 50vw, 100vw"
          label="Plate 02"
          caption="Stone, light and shadow"
          className="col-span-4 md:col-span-4 lg:col-span-4 lg:col-start-2"
        />
        <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-7 lg:pb-16">
          <p className="text-meta tracking-[0.06em] text-ink-muted uppercase">Studio philosophy</p>
          <RevealLines
            id="philosophy-title"
            lines={['Design rooted in purpose.', 'Spaces shaped by experience.']}
            className="mt-6 text-display"
          />
          <FadeIn>
            <p className="mt-8 max-w-[42ch] text-lead text-ink-muted">
              Every space tells a story. Our approach begins with understanding how people live, move, and connect with their
              surroundings.
            </p>
            <TextLink href="/about" className="mt-8">
              Read our philosophy
            </TextLink>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
