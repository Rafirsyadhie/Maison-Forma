import { FadeIn, RevealLines } from '@/components/ui/Reveal'
import { TextLink } from '@/components/ui/TextLink'
import { services } from '@/data/services'

/** Introduction on the left, an editorial list on the right with hairline dividers. No icon cards. */
export function Expertise() {
  return (
    <section aria-labelledby="expertise-title" className="px-page py-section">
      <div className="grid-editorial gap-y-12">
        <div className="col-span-4 md:col-span-6 lg:col-span-4">
          <p className="text-meta tracking-[0.06em] text-ink-muted uppercase">Expertise</p>
          <RevealLines
            id="expertise-title"
            lines={['Architecture and', 'interiors, designed', 'as one.']}
            className="mt-6 text-display"
          />
          <FadeIn>
            <p className="mt-8 max-w-[38ch] text-body text-ink-muted">
              We work on the building and on what happens inside it, so structure, light and furniture are considered together from
              the first sketch.
            </p>
            <TextLink href="/services" className="mt-6">
              See our services
            </TextLink>
          </FadeIn>
        </div>

        <ol className="col-span-4 border-b border-rule md:col-span-8 lg:col-span-7 lg:col-start-6">
          {services.map((service, i) => (
            <FadeIn
              as="li"
              key={service.slug}
              delay={i * 0.08}
              className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-3 border-t border-rule py-8 md:grid-cols-[4rem_1fr_1fr] md:gap-x-6 md:py-10"
            >
              <span className="pt-2 text-meta text-ink-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-title">{service.title}</h3>
              <p className="col-start-2 text-body text-ink-muted md:col-start-3 md:pt-1">{service.summary}</p>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  )
}
