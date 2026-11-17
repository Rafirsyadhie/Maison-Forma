import type { Metadata } from 'next'
import { CtaBand } from '@/components/layout/CtaBand'
import { PageIntro } from '@/components/layout/PageIntro'
import { Plate } from '@/components/ui/Plate'
import { FadeIn } from '@/components/ui/Reveal'
import { services } from '@/data/services'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Architecture design, interior design, commercial spaces and 3D visualization.',
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-sans text-meta tracking-[0.06em] text-ink-muted uppercase">{title}</h3>
      <ul className="mt-3 border-t border-rule">
        {items.map((item) => (
          <li key={item} className="border-b border-rule py-3 text-small">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Four ways we shape a space."
        lead="From a new house to a single room, each service can stand alone or run together within one project."
      />

      {/* Chapters alternate sides so the page doesn't settle into a repeated card pattern. */}
      {services.map((service, i) => {
        const flipped = i % 2 === 1
        return (
          <section key={service.slug} id={service.slug} aria-labelledby={`${service.slug}-title`} className="scroll-mt-24 px-page pb-section">
            <div className="grid-editorial gap-y-10 border-t border-rule pt-10 md:pt-14">
              <Plate
                reveal
                image={service.image}
                ratio="4/5"
                sizes="(width >= 64rem) 38vw, (width >= 48rem) 50vw, 100vw"
                label={`Plate ${String(i + 1).padStart(2, '0')}`}
                caption={service.title}
                className={cn('col-span-4 md:col-span-4 lg:col-span-5', flipped && 'md:order-2 md:col-start-5 lg:col-start-8')}
              />
              <FadeIn className={cn('col-span-4 md:col-span-4 lg:col-span-6', flipped ? 'md:order-1 md:col-start-1 lg:col-start-1' : 'lg:col-start-7')}>
                <span className="text-meta text-ink-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <h2 id={`${service.slug}-title`} className="mt-3 text-display">
                  {service.title}
                </h2>
                <p className="mt-6 text-lead">{service.intro}</p>
                <p className="mt-5 max-w-[56ch] text-body text-ink-muted">{service.description}</p>
                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  <ListBlock title="Scope of work" items={service.scope} />
                  <ListBlock title="Deliverables" items={service.deliverables} />
                </div>
              </FadeIn>
            </div>
          </section>
        )
      })}

      <CtaBand />
    </>
  )
}
