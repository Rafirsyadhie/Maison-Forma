import type { Route } from 'next'
import Link from 'next/link'
import { MetaRow } from '@/components/ui/MetaRow'
import { Plate, type Ratio } from '@/components/ui/Plate'
import type { Project } from '@/data/types'

/** A project plate: the photo and the title both lead to the project. */
export function ProjectCard({
  project,
  ratio,
  sizes,
  className,
  frameClassName,
  index,
  stackedCaption = false,
  reveal = true,
}: {
  project: Project
  ratio: Ratio
  sizes: string
  className?: string
  /** Sizing overrides for the photo frame (e.g. a shared row height). */
  frameClassName?: string
  /** Optional running number shown beside the title, e.g. "01". */
  index?: string
  /** Stacked caption spacing, so captions align across a row. */
  stackedCaption?: boolean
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
      frameClassName={frameClassName}
      stackedCaption={stackedCaption}
      caption={
        <>
          <h3 className="flex items-baseline gap-4 font-display text-title text-ink">
            {index ? (
              <span aria-hidden="true" className="font-sans text-meta tracking-[0.08em] text-ink-muted tabular-nums">
                {index}
              </span>
            ) : null}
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
