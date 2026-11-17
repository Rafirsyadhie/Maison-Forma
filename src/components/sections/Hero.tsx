import { Button } from '@/components/ui/Button'
import { Plate } from '@/components/ui/Plate'
import { TextLink } from '@/components/ui/TextLink'
import { photo } from '@/data/photos'

const lines = ['A thoughtful', 'approach to', 'living.']

/**
 * 5:7 split from 1024px: text left, photograph bleeding to the right edge and capped to the viewport
 * height so the CTAs stay in the first screen. Stacks below 1024px. Intro motion is CSS, so it starts
 * at first paint instead of waiting for hydration.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pl-page grid gap-y-10 pt-6 pb-16 md:pb-24 lg:grid-cols-12 lg:gap-x-[var(--gutter)] lg:pt-2">
      <div className="pr-page lg:col-span-5 lg:self-end lg:pr-0 lg:pb-12">
        <h1 id="hero-title" className="text-hero">
          {lines.map((line, i) => (
            <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <span className="block animate-rise" style={{ animationDelay: `${120 + i * 90}ms` }}>
                {i === lines.length - 1 ? <em>{line}</em> : line}
                {i < lines.length - 1 ? ' ' : null}
              </span>
            </span>
          ))}
        </h1>
        <p className="mt-8 max-w-[34ch] animate-fade-up text-lead text-ink-muted" style={{ animationDelay: '480ms' }}>
          We design considered spaces that bring together architecture, natural materials, and the art of everyday living.
        </p>
        <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: '620ms' }}>
          <Button href="/projects">Explore our work</Button>
          <TextLink href="/about">Discover the studio</TextLink>
        </div>
      </div>

      <Plate
        eager
        image={photo(
          'hero',
          'Open-plan living space with a white sofa, a travertine kitchen counter and a wooden dining table beside a curtained window.',
        )}
        ratio="4/5"
        sizes="(width >= 64rem) 58vw, 100vw"
        label="Plate 01"
        caption="A living space in natural light"
        className="pr-page lg:col-span-7 lg:pr-0"
        frameClassName="max-h-[75svh] lg:max-h-[calc(100svh-7.5rem)]"
      />
    </section>
  )
}
