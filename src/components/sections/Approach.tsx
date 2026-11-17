import { DrawLine, FadeIn, RevealLines } from '@/components/ui/Reveal'
import { stages } from '@/data/services'
import { cn } from '@/lib/cn'

// Each later stage sits a little lower on desktop, so the row reads as a progression, not a feature grid.
const stepOffset = ['lg:mt-0', 'lg:mt-10', 'lg:mt-20', 'lg:mt-30']

/**
 * Horizontal timeline from 1024px, vertical sequence below. A Taupe line draws across (or down) as the
 * section enters the view; the numbered stages fade in after it.
 */
export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="ground-charcoal px-page py-section">
      <div className="grid-editorial gap-y-8">
        <p className="col-span-4 text-meta tracking-[0.06em] text-ink-muted uppercase md:col-span-8 lg:col-span-12">Our approach</p>
        <RevealLines
          id="approach-title"
          lines={['From first thought', 'to final form.']}
          className="col-span-4 text-display md:col-span-6 lg:col-span-6"
        />
      </div>

      <div className="relative mt-16 md:mt-24">
        <DrawLine className="absolute top-0 left-0 hidden w-full bg-taupe lg:block" />
        <ol className="grid gap-y-0 lg:grid-cols-4 lg:gap-x-[var(--gutter)]">
          {stages.map((stage, i) => (
            <FadeIn
              as="li"
              key={stage.number}
              delay={0.25 + i * 0.12}
              className={cn('border-t border-rule py-8 lg:border-t-0 lg:pt-10 lg:pr-6', stepOffset[i])}
            >
              <p className="font-display text-title text-ink-muted tabular-nums">{stage.number}</p>
              <h3 className="mt-4 text-title">{stage.title}</h3>
              <p className="mt-4 max-w-[34ch] text-body text-ink-muted">{stage.text}</p>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  )
}
