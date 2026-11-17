import { ProjectCard } from '@/components/projects/ProjectCard'
import { FadeIn, RevealLines } from '@/components/ui/Reveal'
import { TextLink } from '@/components/ui/TextLink'
import { projects } from '@/data/projects'

/**
 * Asymmetric gallery: a wide lead plate, a tall plate dropped below its top edge, then a square and a
 * landscape plate on a staggered baseline. Sizes and ratios differ so no two neighbours read as cards.
 */
export function SelectedWorks() {
  const [serene, solace, forma, nara] = projects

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

      <div className="grid-editorial mt-16 gap-y-14 md:mt-24 md:gap-y-20">
        {serene ? (
          <ProjectCard
            project={serene}
            ratio="16/9"
            sizes="(width >= 64rem) 62vw, 100vw"
            className="col-span-4 md:col-span-8 lg:col-span-8"
          />
        ) : null}
        {solace ? (
          <ProjectCard
            project={solace}
            ratio="4/5"
            sizes="(width >= 64rem) 30vw, (width >= 48rem) 50vw, 100vw"
            className="col-span-4 md:col-span-4 md:col-start-5 lg:col-span-4 lg:col-start-9 lg:mt-40"
          />
        ) : null}
        {forma ? (
          <ProjectCard
            project={forma}
            ratio="1/1"
            sizes="(width >= 64rem) 38vw, (width >= 48rem) 50vw, 100vw"
            className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-2"
          />
        ) : null}
        {nara ? (
          <ProjectCard
            project={nara}
            ratio="3/2"
            sizes="(width >= 64rem) 46vw, (width >= 48rem) 75vw, 100vw"
            className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-6 lg:col-start-7 lg:mt-32"
          />
        ) : null}
      </div>
    </section>
  )
}
