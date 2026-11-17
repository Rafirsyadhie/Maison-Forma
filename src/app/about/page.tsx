import type { Metadata } from 'next'
import { CtaBand } from '@/components/layout/CtaBand'
import { PageIntro } from '@/components/layout/PageIntro'
import { Plate } from '@/components/ui/Plate'
import { FadeIn, RevealLines } from '@/components/ui/Reveal'
import { TextLink } from '@/components/ui/TextLink'
import { photo } from '@/data/photos'
import { site } from '@/data/site'
import { cn } from '@/lib/cn'
import { CONTENT_WIDTH_SIZES } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About',
  description: 'The philosophy, principles and approach behind Maison Forma, a conceptual architecture and interior design studio.',
}

const principles = [
  {
    title: 'Begin with how people live',
    text: 'Before we draw, we ask how a household spends its days: who cooks, where people gather, what needs to be stored and what needs to be seen.',
  },
  {
    title: 'Let the climate lead the plan',
    text: 'Sun, rain and breeze shape our buildings as much as the brief does. Shade, cross-ventilation and planting come before machinery.',
  },
  {
    title: 'Choose materials that age well',
    text: 'Stone, timber, lime and clay change with use and weather. We design them to look better in ten years than on the day they are finished.',
  },
  {
    title: 'Design the building and the interior together',
    text: 'Structure, light, joinery and furniture are drawn at the same time, so a room reads as one idea rather than a collection of parts.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About the studio"
        title={site.tagline}
        lead={
          <>
            <p>Maison Forma is a conceptual architecture and interior design studio in Jakarta, working on homes, hospitality and commercial spaces.</p>
            <p className="mt-4 text-small">
              The studio is fictional: it was created as a design portfolio piece, and no real company stands behind it.
            </p>
          </>
        }
      />

      <Plate
        eager
        image={photo('about-1', 'Earthy timber structure with a curved stair and potted plants under a deep roof.')}
        ratio="16/9"
        sizes={CONTENT_WIDTH_SIZES}
        label="Plate 01"
        caption="Timber, earth and shade"
        className="px-page"
        frameClassName="max-h-[80svh]"
      />

      <section aria-labelledby="philosophy-title" className="px-page py-section">
        <div className="grid-editorial gap-y-10">
          <p className="col-span-4 text-meta tracking-[0.06em] text-ink-muted uppercase md:col-span-8 lg:col-span-3">Philosophy</p>
          <RevealLines
            id="philosophy-title"
            lines={['We start with', 'how people live.']}
            className="col-span-4 text-display md:col-span-6 lg:col-span-5"
          />
          <FadeIn className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-4 lg:col-start-9 lg:pt-3">
            <p className="text-body text-ink-muted">
              Every space tells a story. Our approach begins with understanding how people live, move, and connect with their
              surroundings, then shaping architecture and interiors around those patterns.
            </p>
            <p className="mt-6 text-body text-ink-muted">
              We prefer a few well-made decisions to many clever ones: a plan that works with the sun, a short list of honest
              materials, and details that are pleasant to touch every day.
            </p>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="ground-ivory px-page py-section">
        <h2 id="principles-title" className="text-display">
          Design principles
        </h2>
        <ol className="grid-editorial mt-14 gap-y-12">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className={cn(
                'col-span-4 border-t border-rule pt-6 md:col-span-4 lg:col-span-5',
                i % 2 === 1 && 'lg:col-start-8 lg:mt-20',
              )}
            >
              <span className="text-meta text-ink-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-title">{p.title}</h3>
              <p className="mt-4 max-w-[44ch] text-body text-ink-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="approach-title" className="px-page py-section">
        <h2 id="approach-title" className="max-w-[18ch] text-display">
          Architecture and interiors, one approach.
        </h2>
        <div className="grid-editorial mt-14 gap-y-16">
          <div className="col-span-4 md:col-span-4 lg:col-span-5">
            <Plate
              reveal
              image={photo('about-2', 'Rough beige concrete surface with deep, irregular indentations.')}
              ratio="1/1"
              sizes="(width >= 64rem) 38vw, (width >= 48rem) 50vw, 100vw"
              label="Plate 02"
              caption="Surface and texture"
            />
            <FadeIn>
              <h3 className="mt-8 text-title">Architecture</h3>
              <p className="mt-4 max-w-[44ch] text-body text-ink-muted">
                Our buildings start from the site: its orientation, its neighbours and its climate. We work in section as much as in
                plan, because in the tropics the roof and the shade it casts often decide how a building feels.
              </p>
            </FadeIn>
          </div>
          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8 lg:mt-32">
            <Plate
              reveal
              image={photo('about-3', 'Wooden chairs with cane backs around a table, crossed by sunlight and shadow.')}
              ratio="4/5"
              sizes="(width >= 64rem) 38vw, (width >= 48rem) 50vw, 100vw"
              label="Plate 03"
              caption="Light across a dining room"
            />
            <FadeIn>
              <h3 className="mt-8 text-title">Interiors</h3>
              <p className="mt-4 max-w-[44ch] text-body text-ink-muted">
                Inside, we plan storage and joinery first, then light, then finishes. Furniture comes last and is chosen to suit the
                room, so the result feels calm, personal and easy to live in.
              </p>
            </FadeIn>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-rule pt-8">
          <TextLink href="/services">See our services</TextLink>
          <TextLink href="/projects">View the projects</TextLink>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
