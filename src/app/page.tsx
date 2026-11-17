// TODO(phase-2): temporary Phase 1 foundation specimen. Replaced by the real homepage in Phase 2.
import type { Metadata } from 'next'
import { Button } from '@/components/ui/Button'
import { MetaRow } from '@/components/ui/MetaRow'
import { Plate } from '@/components/ui/Plate'
import { FadeIn, RevealLines } from '@/components/ui/Reveal'
import { TextLink } from '@/components/ui/TextLink'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Foundation specimen',
}

const palette = [
  { name: 'Limestone', hex: '#F3EFE8', swatch: 'bg-limestone', role: 'Default ground', check: 'Charcoal text 10.63:1' },
  { name: 'Warm Ivory', hex: '#E7DFD2', swatch: 'bg-ivory', role: 'Alternate ground', check: 'Charcoal text 9.21:1' },
  { name: 'Sand', hex: '#D6C8B5', swatch: 'bg-sand', role: 'Image frames', check: 'As text on Charcoal 7.42:1' },
  { name: 'Stone', hex: '#B4A38D', swatch: 'bg-stone', role: 'Hairlines', check: 'As text on Charcoal 4.97:1' },
  { name: 'Taupe', hex: '#998875', swatch: 'bg-taupe', role: 'Accent, decorative only', check: 'Never text (2.99:1)' },
  { name: 'Deep Charcoal', hex: '#39352F', swatch: 'bg-charcoal', role: 'Text, dark ground', check: 'Focus ring, buttons' },
  { name: 'Muted Brown', hex: '#756B5D', swatch: 'bg-brown', role: 'Metadata on Limestone', check: '4.56:1 on Limestone' },
  { name: 'Muted Brown Deep', hex: '#696054', swatch: 'bg-brown-deep', role: 'Metadata on Ivory', check: '4.67:1 on Ivory' },
]

const typeScale = [
  { token: 'text-hero', spec: 'Cormorant · 44 to 80px', sample: 'A thoughtful approach', className: 'font-display text-hero' },
  { token: 'text-display', spec: 'Cormorant · 34 to 60px', sample: 'A collection of considered spaces', className: 'font-display text-display' },
  { token: 'text-title', spec: 'Cormorant · 24 to 36px', sample: 'From first thought to final form', className: 'font-display text-title' },
  { token: 'text-lead', spec: 'DM Sans · 18 to 21px', sample: 'Every space tells a story.', className: 'text-lead' },
  { token: 'text-body', spec: 'DM Sans · 16 to 17px', sample: 'Our approach begins with understanding how people live, move, and connect with their surroundings.', className: 'text-body' },
  { token: 'text-nav', spec: 'DM Sans · 13px', sample: 'About  Services  Projects  Journal  Contact', className: 'text-nav' },
  { token: 'text-meta', spec: 'DM Sans · 11 to 12px', sample: 'Residential · Jakarta · 2025', className: 'text-meta text-ink-muted tabular-nums' },
]

const grounds = [
  { utility: 'ground-limestone', name: 'Limestone' },
  { utility: 'ground-ivory', name: 'Warm Ivory' },
  { utility: 'ground-charcoal', name: 'Deep Charcoal' },
]

const heroLines = ['A thoughtful', 'approach to', 'living.']

function SpecimenHeading({ id, index, title }: { id: string; index: string; title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-4 border-t border-rule pt-4 md:mb-16">
      <span className="text-meta tracking-[0.06em] text-ink-muted uppercase tabular-nums">{index}</span>
      <h2 id={id} className="text-title">
        {title}
      </h2>
    </div>
  )
}

export default function FoundationSpecimen() {
  return (
    <>
      <header className="px-page flex flex-wrap items-baseline justify-between gap-4 py-6">
        <p className="font-display text-[1.75rem] leading-none font-medium tracking-[-0.01em]">Maison Forma</p>
        <p className="text-meta text-ink-muted">Foundation specimen · Phase 1 · temporary page</p>
      </header>

      {/* Hero type and CSS intro motion, in the brief's 5:7 split. The image column bleeds to the right edge. */}
      <section aria-labelledby="specimen-title" className="pl-page grid items-end gap-y-10 pb-16 lg:grid-cols-12 lg:gap-x-6 lg:pb-24">
        <div className="pr-page lg:col-span-5 lg:pr-0 lg:pb-8">
          <h1 id="specimen-title" className="text-hero">
            {heroLines.map((line, i) => (
              <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <span className="block animate-rise" style={{ animationDelay: `${120 + i * 90}ms` }}>
                  {i === heroLines.length - 1 ? <em>{line}</em> : line}
                  {i < heroLines.length - 1 ? ' ' : null}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-[34ch] animate-fade-up text-lead text-ink-muted" style={{ animationDelay: '480ms' }}>
            We design considered spaces that bring together architecture, natural materials, and the art of everyday living.
          </p>
          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: '620ms' }}>
            <Button href="/#plates">Jump to plates</Button>
            <TextLink href="/#grounds">Jump to grounds</TextLink>
          </div>
        </div>
        <Plate
          eager
          ratio="4/5"
          sizes="(width >= 64rem) 55vw, 100vw"
          label="Plate 01"
          caption="Hero frame · 4:5 · photograph arrives in Phase 2"
          className="pr-page lg:col-span-7 lg:pr-0"
          frameClassName="lg:max-h-[calc(100svh-7rem)]"
        />
      </section>

      <div className="px-page space-y-24 pb-24 md:space-y-32 md:pb-32">
        <section aria-labelledby="palette">
          <SpecimenHeading id="palette" index="01" title="Palette and roles" />
          <ul className="grid grid-cols-2 gap-x-[var(--gutter)] gap-y-10 md:grid-cols-4">
            {palette.map((c) => (
              <li key={c.name}>
                <div className={cn('aspect-[4/3] border border-rule', c.swatch)} />
                <p className="mt-3 text-small font-medium">{c.name}</p>
                <p className="text-meta text-ink-muted tabular-nums">
                  {c.hex} · {c.role}
                </p>
                <p className="text-meta text-ink-muted">{c.check}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="type">
          <SpecimenHeading id="type" index="02" title="Type scale" />
          <ul className="divide-y divide-rule border-y border-rule">
            {typeScale.map((t) => (
              <li key={t.token} className="grid gap-3 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
                <p className="text-meta text-ink-muted">
                  <span className="block text-ink">{t.token}</span>
                  {t.spec}
                </p>
                <p className={t.className}>{t.sample}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="grounds">
          <SpecimenHeading id="grounds" index="03" title="Grounds and controls" />
          <div className="grid gap-[var(--gutter)] lg:grid-cols-3">
            {grounds.map((g) => (
              <div key={g.utility} className={cn(g.utility, 'flex flex-col gap-6 p-8 md:p-10')}>
                <MetaRow
                  items={[
                    { label: 'Ground', value: g.name },
                    { label: 'Utility', value: g.utility },
                  ]}
                />
                <h3 className="text-title">Spaces shaped with intention.</h3>
                <p className="text-body">
                  Every space tells a story. Our approach begins with understanding how people live, move, and connect with their
                  surroundings.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button href="/#type">Jump to type</Button>
                  <Button href="/#palette" variant="outline">
                    Jump to palette
                  </Button>
                  <Button disabled>Disabled state</Button>
                </div>
                <TextLink href="/#motion">Jump to motion</TextLink>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="plates">
          <SpecimenHeading id="plates" index="04" title="Plates" />
          <div className="grid-editorial gap-y-12 md:gap-y-16">
            <Plate
              reveal
              ratio="16/9"
              sizes="(width >= 64rem) 58vw, 100vw"
              label="Plate 02"
              caption="Featured project · 16:9"
              className="col-span-4 md:col-span-8 lg:col-span-7"
            />
            <Plate
              reveal
              ratio="4/5"
              sizes="(width >= 64rem) 33vw, (width >= 48rem) 62vw, 100vw"
              label="Plate 03"
              caption="Secondary project · 4:5"
              className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9 lg:mt-32"
            />
            <Plate
              reveal
              ratio="3/2"
              sizes="(width >= 64rem) 42vw, (width >= 48rem) 50vw, 100vw"
              label="Plate 04"
              caption="Interior · 3:2"
              className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-2"
            />
            <Plate
              reveal
              ratio="1/1"
              sizes="(width >= 64rem) 25vw, 50vw"
              label="Plate 05"
              caption="Material · 1:1"
              className="col-span-2 md:col-span-2 lg:col-span-3 lg:col-start-8 lg:mt-20"
            />
            <Plate
              reveal
              ratio="3/4"
              sizes="(width >= 64rem) 25vw, 50vw"
              label="Plate 06"
              caption="Journal · 3:4"
              className="col-span-2 md:col-span-2 lg:col-span-3 lg:col-start-10 lg:-mt-24"
            />
          </div>
        </section>

        <section aria-labelledby="grid">
          <SpecimenHeading id="grid" index="05" title="Grid" />
          <div className="grid-editorial" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className={cn('h-28 bg-ivory', i >= 8 ? 'hidden lg:block' : i >= 4 && 'hidden md:block')}
              />
            ))}
          </div>
          <p className="mt-4 text-meta text-ink-muted">
            <span className="md:hidden">4 columns · 16px gutters · 20px margins</span>
            <span className="hidden md:inline lg:hidden">8 columns · 20px gutters · 32px margins</span>
            <span className="hidden lg:inline">12 columns · 24px gutters · 60px margins · 1320px maximum content width</span>
          </p>
        </section>

        <section aria-labelledby="motion">
          <SpecimenHeading id="motion" index="06" title="Scroll motion" />
          <div className="grid-editorial gap-y-10">
            <RevealLines
              lines={['Design rooted in purpose.', 'Spaces shaped by experience.']}
              className="col-span-4 text-display md:col-span-6 lg:col-span-7"
            />
            <FadeIn className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9 lg:pt-4">
              <p className="text-body text-ink-muted">
                Headings rise line by line; supporting text fades up 20px. With reduced motion enabled, everything is simply shown.
              </p>
            </FadeIn>
          </div>
        </section>
      </div>
    </>
  )
}
