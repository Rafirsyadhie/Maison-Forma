import { recipeSlot } from '@/components/projects/gallery-recipe'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { FadeIn, RevealLines } from '@/components/ui/Reveal'
import { TextLink } from '@/components/ui/TextLink'
import { projects } from '@/data/projects'

/** The first four projects in the shared asymmetric gallery layout. */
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

      <div className="grid-editorial mt-16 gap-y-14 md:mt-24 md:gap-y-20">
        {projects.slice(0, 4).map((project, i) => {
          const slot = recipeSlot(i)
          return <ProjectCard key={project.slug} project={project} ratio={slot.ratio} sizes={slot.sizes} className={slot.className} />
        })}
      </div>
    </section>
  )
}
