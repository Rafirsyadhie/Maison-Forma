'use client'

import type { Route } from 'next'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { ViewTransition } from 'react'
import { ProjectCard } from '@/components/projects/ProjectCard'
import type { Ratio } from '@/components/ui/Plate'
import type { Project, ProjectCategory } from '@/data/types'
import { cn } from '@/lib/cn'

type Option = 'All' | ProjectCategory

// The asymmetric gallery repeats every four plates: wide lead, dropped tall plate, square, offset landscape.
const recipe: { ratio: Ratio; className: string; sizes: string }[] = [
  { ratio: '16/9', className: 'col-span-4 md:col-span-8 lg:col-span-8', sizes: '(width >= 64rem) 62vw, 100vw' },
  {
    ratio: '4/5',
    className: 'col-span-4 md:col-span-4 md:col-start-5 lg:col-span-4 lg:col-start-9 lg:mt-40',
    sizes: '(width >= 64rem) 30vw, (width >= 48rem) 50vw, 100vw',
  },
  { ratio: '1/1', className: 'col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-2', sizes: '(width >= 64rem) 38vw, (width >= 48rem) 50vw, 100vw' },
  {
    ratio: '3/2',
    className: 'col-span-4 md:col-span-6 md:col-start-3 lg:col-span-6 lg:col-start-7 lg:mt-32',
    sizes: '(width >= 64rem) 46vw, (width >= 48rem) 75vw, 100vw',
  },
]

type ViewProps = {
  projects: Project[]
  categories: ProjectCategory[]
  active: Option
  /** Absent in the static fallback rendered before hydration. */
  onChoose?: (option: Option) => void
}

/** Filter buttons, result count and the asymmetric gallery for the chosen category. */
export function ProjectFilterView({ projects, categories, active, onChoose }: ViewProps) {
  const visible = active === 'All' ? projects : projects.filter((p) => p.category === active)
  const options: Option[] = ['All', ...categories]

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-7 gap-y-1 border-b border-rule">
        {options.map((option) => {
          const count = option === 'All' ? projects.length : projects.filter((p) => p.category === option).length
          const pressed = active === option
          return (
            <button
              key={option}
              type="button"
              aria-pressed={pressed}
              onClick={() => onChoose?.(option)}
              className={cn(
                'relative inline-flex min-h-12 min-w-11 items-center justify-center gap-2 text-nav tracking-[0.01em] transition-colors duration-300',
                // Selected: Charcoal text with a Charcoal underline (state). Others: muted, Taupe underline on hover.
                "after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:transition-[scale,background-color] after:duration-300 after:content-['']",
                pressed ? 'text-ink after:scale-x-100 after:bg-ink' : 'text-ink-muted after:scale-x-0 after:bg-taupe hover:text-ink hover:after:scale-x-100',
              )}
            >
              {option}
              <span className="text-meta tabular-nums">{count}</span>
            </button>
          )
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-meta text-ink-muted">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        {active === 'All' ? '' : ` in ${active}`}
      </p>

      {/* Changing the key on a navigation makes React crossfade the old and new grid (styled as .grid-swap). */}
      <ViewTransition key={active} name="project-grid" share="grid-swap" enter="grid-swap" default="none">
        <div>
      {visible.length === 0 ? (
        <div className="mt-16 border-y border-rule py-16">
          <p className="font-display text-title">No projects in this category yet.</p>
          <button
            type="button"
            onClick={() => onChoose?.('All')}
            className="mt-4 inline-flex min-h-11 items-center text-small underline underline-offset-4"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="grid-editorial mt-12 gap-y-14 md:mt-16 md:gap-y-20">
          {visible.map((project, i) => {
            const slot = recipe[i % recipe.length]!
            return (
              <ProjectCard
                key={project.slug}
                project={project}
                ratio={slot.ratio}
                sizes={slot.sizes}
                className={slot.className}
                reveal={false}
              />
            )
          })}
        </div>
      )}
        </div>
      </ViewTransition>
    </>
  )
}

/**
 * Interactive filter. The category lives in ?category= so a filtered view can be linked and survives
 * reload; render inside <Suspense> with ProjectFilterView as the static fallback.
 */
export function ProjectFilter({ projects, categories }: Omit<ViewProps, 'active' | 'onChoose'>) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const fromUrl = params.get('category')?.toLowerCase()
  const active: Option = categories.find((c) => c.toLowerCase() === fromUrl) ?? 'All'

  const choose = (option: Option) => {
    const href = option === 'All' ? pathname : `${pathname}?category=${option.toLowerCase()}`
    router.replace(href as Route, { scroll: false })
  }

  return <ProjectFilterView projects={projects} categories={categories} active={active} onChoose={choose} />
}
