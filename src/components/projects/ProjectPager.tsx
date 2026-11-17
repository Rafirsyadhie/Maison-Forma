import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Route } from 'next'
import Link from 'next/link'
import type { Project } from '@/data/types'

/** Previous / next project, wrapping around the list so the sequence never dead-ends. */
export function ProjectPager({ previous, next }: { previous: Project; next: Project }) {
  const linkClass = 'group/pager flex min-h-24 flex-col justify-center gap-2 py-8'
  return (
    <nav aria-label="More projects" className="px-page">
      <div className="grid border-t border-rule md:grid-cols-2">
        <Link href={`/projects/${previous.slug}` as Route} className={`${linkClass} border-b border-rule md:border-r md:border-b-0 md:pr-8`}>
          <span className="flex items-center gap-2 text-meta text-ink-muted">
            <ArrowLeft aria-hidden="true" strokeWidth={1.25} className="size-4 transition-transform duration-300 ease-editorial group-hover/pager:-translate-x-1" />
            Previous project
          </span>
          <span className="font-display text-title">{previous.title}</span>
        </Link>
        <Link href={`/projects/${next.slug}` as Route} className={`${linkClass} md:items-end md:pl-8 md:text-right`}>
          <span className="flex items-center gap-2 text-meta text-ink-muted">
            Next project
            <ArrowRight aria-hidden="true" strokeWidth={1.25} className="size-4 transition-transform duration-300 ease-editorial group-hover/pager:translate-x-1" />
          </span>
          <span className="font-display text-title">{next.title}</span>
        </Link>
      </div>
    </nav>
  )
}
