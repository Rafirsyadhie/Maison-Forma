import type { ReactNode } from 'react'

/**
 * Opening of an inner page: a small label, a large headline and a lead paragraph set low on the
 * right. CSS intro motion, so it plays at first paint like the homepage hero.
 */
export function PageIntro({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="px-page pt-10 pb-14 md:pt-16 md:pb-20">
      <div className="grid-editorial gap-y-8">
        <p className="col-span-4 animate-fade-up text-meta tracking-[0.06em] text-ink-muted uppercase md:col-span-8 lg:col-span-12">
          {eyebrow}
        </p>
        <h1
          id="page-title"
          className="col-span-4 animate-fade-up text-hero md:col-span-7 lg:col-span-7"
          style={{ animationDelay: '80ms' }}
        >
          {title}
        </h1>
        {lead ? (
          <div
            className="col-span-4 animate-fade-up text-lead text-ink-muted md:col-span-6 lg:col-span-4 lg:col-start-9 lg:self-end"
            style={{ animationDelay: '200ms' }}
          >
            {lead}
          </div>
        ) : null}
      </div>
    </section>
  )
}
