import type { ReactNode } from 'react'
import { Plate } from '@/components/ui/Plate'
import { FadeIn } from '@/components/ui/Reveal'
import type { Captioned, Project } from '@/data/types'
import { cn } from '@/lib/cn'
import { ratioFor } from '@/lib/content'

const isLandscape = (c: Captioned) => ratioFor(c.image) === '3/2'

// The first two plates share one row height from 768px, so their tops and bottoms align.
const pairedFrame = 'md:aspect-auto md:h-[clamp(20rem,38vw,36rem)]'

function Label({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="font-sans text-meta tracking-[0.06em] text-ink-muted uppercase">
      {children}
    </h2>
  )
}

/**
 * Overview as a label column and a serif lede, then the gallery as an aligned pair of plates
 * followed by the third plate set beside the design concept, so text and photographs answer each other.
 */
export function ProjectStory({ project }: { project: Project }) {
  // The landscape photo, if any, takes the wide side of the pair.
  const [a, b, c] = [...project.gallery].sort((x, y) => Number(isLandscape(y)) - Number(isLandscape(x))) as [
    Captioned,
    Captioned,
    Captioned,
  ]
  const cWide = isLandscape(c)
  const [lede, ...overviewRest] = project.overview

  return (
    <>
      <section aria-labelledby="overview-title" className="px-page py-section">
        <div className="grid-editorial gap-y-6 border-t border-rule pt-6 md:pt-8">
          <div className="col-span-4 md:col-span-2 lg:col-span-3">
            <Label id="overview-title">Overview</Label>
          </div>
          <FadeIn className="col-span-4 md:col-span-6 lg:col-span-8 lg:col-start-5">
            <p className="font-display text-[clamp(1.5rem,1.15rem+1vw,2.125rem)] leading-[1.3] text-ink">{lede}</p>
            {overviewRest.map((p) => (
              <p key={p.slice(0, 24)} className="mt-8 max-w-[62ch] text-body text-ink-muted">
                {p}
              </p>
            ))}
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="concept-title" className="px-page pb-section">
        <div className="grid-editorial gap-y-10">
          <Plate
            reveal
            image={a.image}
            ratio={isLandscape(a) ? '3/2' : '4/5'}
            sizes="(width >= 90rem) 760px, (width >= 64rem) 54vw, (width >= 48rem) 60vw, 100vw"
            label="Plate 02"
            caption={a.caption}
            className="col-span-4 md:col-span-5 lg:col-span-7"
            frameClassName={pairedFrame}
          />
          <Plate
            reveal
            image={b.image}
            ratio="4/5"
            sizes="(width >= 90rem) 540px, (width >= 64rem) 38vw, (width >= 48rem) 36vw, 100vw"
            label="Plate 03"
            caption={b.caption}
            className="col-span-4 md:col-span-3 lg:col-span-5"
            frameClassName={pairedFrame}
          />
        </div>

        <div className="grid-editorial mt-16 items-center gap-y-10 md:mt-24">
          <Plate
            reveal
            image={c.image}
            ratio={cWide ? '3/2' : '4/5'}
            sizes={
              cWide
                ? '(width >= 90rem) 650px, (width >= 64rem) 46vw, (width >= 48rem) 60vw, 100vw'
                : '(width >= 90rem) 540px, (width >= 64rem) 38vw, (width >= 48rem) 48vw, 100vw'
            }
            label="Plate 04"
            caption={c.caption}
            className={cn('col-span-4', cWide ? 'md:col-span-5 lg:col-span-6' : 'md:col-span-4 lg:col-span-5')}
          />
          <FadeIn className={cn('col-span-4', cWide ? 'md:col-span-3 lg:col-span-5 lg:col-start-8' : 'md:col-span-4 lg:col-span-6 lg:col-start-7')}>
            <Label id="concept-title">Design concept</Label>
            {project.concept.map((p, i) => (
              <p key={p.slice(0, 24)} className={cn('mt-6 max-w-[56ch]', i === 0 ? 'text-lead text-ink' : 'text-body text-ink-muted')}>
                {p}
              </p>
            ))}
          </FadeIn>
        </div>
      </section>
    </>
  )
}
