import { ProjectCard } from '@/components/projects/ProjectCard'
import { FadeIn, RevealLines } from '@/components/ui/Reveal'
import { TextLink } from '@/components/ui/TextLink'
import { projects } from '@/data/projects'

const WIDE_SIZES = '(width >= 90rem) 820px, (width >= 64rem) 56vw, (width >= 48rem) 50vw, 100vw'
const NARROW_SIZES = '(width >= 90rem) 580px, (width >= 64rem) 40vw, (width >= 48rem) 50vw, 100vw'

/**
 * Homepage-only layout: two aligned rows that alternate wide/narrow (7+5, then 5+7).
 * Plates in a row share one height on desktop, so tops, bottoms and captions line up.
 */
const homeSlots = [
  { className: 'col-span-4 md:col-span-4 lg:col-span-7', sizes: WIDE_SIZES },
  { className: 'col-span-4 md:col-span-4 lg:col-span-5', sizes: NARROW_SIZES },
  { className: 'col-span-4 md:col-span-4 lg:col-span-5', sizes: NARROW_SIZES },
  { className: 'col-span-4 md:col-span-4 lg:col-span-7', sizes: WIDE_SIZES },
]

export function SelectedWorks() {
  return (
    <section aria-labelledby="works-title" className="ground-ivory px-page py-section">
      <div className="grid-editorial gap-y-8">
        <RevealLines
          id="works-title"
          lines={['A collection of', 'considered spaces.']}
          className="col-span-4 text-display md:col-span-6 lg:col-span-6"
        />
        <FadeIn className="col-span-4 md:col-span-5 lg:col-span-4 lg:col-start-9 lg:self-end">
          <p className="text-body text-ink-muted">
            Each project is an exploration of form, material, and the relationship between people and place.
          </p>
          <TextLink href="/projects" className="mt-6">
            View all projects
          </TextLink>
        </FadeIn>
      </div>

      <div className="grid-editorial mt-16 gap-y-14 md:mt-24 md:gap-y-16 lg:gap-y-24">
        {projects.slice(0, 4).map((project, i) => {
          const slot = homeSlots[i]!
          return (
            <ProjectCard
              key={project.slug}
              project={project}
              index={String(i + 1).padStart(2, '0')}
              ratio="4/5"
              frameClassName="max-md:aspect-[4/3] lg:aspect-auto lg:h-[clamp(24rem,36vw,38rem)]"
              sizes={slot.sizes}
              className={slot.className}
              stackedCaption
            />
          )
        })}
      </div>
    </section>
  )
}
