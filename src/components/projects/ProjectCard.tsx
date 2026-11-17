import type { Route } from 'next'
import Link from 'next/link'
import { MetaRow } from '@/components/ui/MetaRow'
import { Plate, type Ratio } from '@/components/ui/Plate'
import type { Project } from '@/data/types'

/** A project plate: the photo and the title both lead to the project; the credit stays its own link. */
export function ProjectCard({
  project,
  ratio,
  sizes,
  className,
  reveal = true,
}: {
  project: Project
  ratio: Ratio
  sizes: string
  className?: string
  /** Scroll-triggered clip reveal; off where the grid already animates as a whole (the project filter). */
  reveal?: boolean
}) {
  const href = `/projects/${project.slug}` as Route
  return (
    <Plate
      reveal={reveal}
      href={href}
      image={project.hero}
      ratio={ratio}
      sizes={sizes}
      className={className}
      caption={
        <>
          <h3 className="font-display text-title text-ink">
            <Link href={href} className="underline decoration-transparent decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-taupe">
              {project.title}
            </Link>
          </h3>
          <MetaRow
            className="mt-2"
            items={[
              { label: 'Category', value: project.category },
              { label: 'Location', value: project.location },
              { label: 'Year', value: project.year },
              { label: 'Status', value: project.status },
            ]}
          />
        </>
      }
    />
  )
}
