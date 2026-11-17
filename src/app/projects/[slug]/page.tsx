import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectPager } from '@/components/projects/ProjectPager'
import { Plate } from '@/components/ui/Plate'
import { FadeIn } from '@/components/ui/Reveal'
import { adjacentProjects, getProject, projects, relatedProjects } from '@/data/projects'
import { cn } from '@/lib/cn'
import { ogImages, ratioFor } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  return {
    title: project.title,
    description: `${project.summary} A conceptual ${project.category.toLowerCase()} project by Maison Forma.`,
    openGraph: { title: project.title, description: project.summary, images: ogImages(project.hero) },
  }
}

// Gallery slots adapt to each photo's orientation: landscape photos take the wider spans.
const slotClass = (landscape: boolean, slot: number) =>
  [
    landscape ? 'col-span-4 md:col-span-8 lg:col-span-7' : 'col-span-4 md:col-span-5 lg:col-span-5',
    'col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9 lg:mt-40',
    landscape ? 'col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-3' : 'col-span-4 md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-3',
  ][slot]

export default async function ProjectPage({ params }: PageProps<'/projects/[slug]'>) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  const { previous, next } = adjacentProjects(project.slug)
  const related = relatedProjects(project.slug)

  const facts = [
    { label: 'Category', value: project.category },
    { label: 'Location', value: project.location },
    { label: 'Year', value: project.year },
    { label: 'Status', value: project.status },
  ]

  return (
    <article>
      <header className="px-page pt-10 md:pt-16">
        <div className="grid-editorial items-end gap-y-10">
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <p className="animate-fade-up text-meta text-ink-muted">
              <Link href="/projects" className="inline-flex min-h-11 min-w-11 items-center underline decoration-rule underline-offset-4 hover:decoration-ink">
                Projects
              </Link>
              <span aria-hidden="true"> / </span>
              {project.category}
            </p>
            <h1 className="mt-4 animate-fade-up text-hero" style={{ animationDelay: '80ms' }}>
              {project.title}
            </h1>
            <p className="mt-6 max-w-[46ch] animate-fade-up text-lead text-ink-muted" style={{ animationDelay: '200ms' }}>
              {project.summary}
            </p>
          </div>
          <dl className="col-span-4 grid animate-fade-up grid-cols-2 gap-x-6 gap-y-5 border-t border-rule pt-5 md:col-span-2 md:grid-cols-1 lg:col-span-3 lg:col-start-10" style={{ animationDelay: '280ms' }}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-meta tracking-[0.06em] text-ink-muted uppercase">{f.label}</dt>
                <dd className="mt-1 text-small">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <Plate
        eager
        image={project.hero}
        ratio="16/9"
        sizes="100vw"
        label="Plate 01"
        caption={project.heroCaption}
        className="px-page mt-12 md:mt-16"
        frameClassName="max-h-[80svh]"
      />

      <section aria-label="Overview and design concept" className="px-page py-section">
        <div className="grid-editorial gap-y-14">
          <FadeIn className="col-span-4 md:col-span-6 lg:col-span-5">
            <h2 className="text-title">Overview</h2>
            {project.overview.map((p) => (
              <p key={p.slice(0, 24)} className="mt-6 text-body text-ink-muted">
                {p}
              </p>
            ))}
          </FadeIn>
          <FadeIn className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-8 lg:mt-28">
            <h2 className="text-title">Design concept</h2>
            {project.concept.map((p) => (
              <p key={p.slice(0, 24)} className="mt-6 text-body text-ink-muted">
                {p}
              </p>
            ))}
          </FadeIn>
        </div>
      </section>

      <section aria-label="Gallery" className="px-page pb-section">
        <div className="grid-editorial gap-y-14 md:gap-y-20">
          {project.gallery.map((item, i) => {
            const ratio = ratioFor(item.image)
            return (
              <Plate
                key={item.image.id}
                reveal
                image={item.image}
                ratio={i === 1 ? '4/5' : ratio}
                sizes="(width >= 64rem) 55vw, 100vw"
                label={`Plate ${String(i + 2).padStart(2, '0')}`}
                caption={item.caption}
                className={slotClass(ratio === '3/2', i)}
              />
            )
          })}
        </div>
      </section>

      <section aria-labelledby="materials-title" className="ground-ivory px-page py-section">
        <div className="grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <h2 id="materials-title" className="text-display">
              Material palette
            </h2>
            <dl className="mt-10 border-b border-rule">
              {project.materials.map((m) => (
                <FadeIn key={m.name} className="grid gap-2 border-t border-rule py-6 md:grid-cols-[14rem_1fr] md:gap-6">
                  <dt className="font-display text-title">{m.name}</dt>
                  <dd className="text-body text-ink-muted md:pt-1">{m.note}</dd>
                </FadeIn>
              ))}
            </dl>
            <p className="mt-8 max-w-[60ch] text-meta text-ink-muted">
              Photography is licensed from Unsplash and used to illustrate the concept. It does not show built work.
            </p>
          </div>
          <Plate
            reveal
            image={project.materialImage.image}
            ratio="4/5"
            sizes="(width >= 64rem) 30vw, (width >= 48rem) 50vw, 100vw"
            label="Material"
            caption={project.materialImage.caption}
            className="col-span-4 md:col-span-4 lg:col-span-4 lg:col-start-9"
          />
        </div>
      </section>

      <section aria-labelledby="related-title" className="px-page py-section">
        <h2 id="related-title" className="text-display">
          Related projects
        </h2>
        <div className="grid-editorial mt-12 gap-y-14">
          {related.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              ratio="4/5"
              sizes="(width >= 64rem) 38vw, (width >= 48rem) 50vw, 100vw"
              className={cn('col-span-4 md:col-span-4 lg:col-span-5', i === 1 && 'lg:col-start-8 lg:mt-24')}
            />
          ))}
        </div>
      </section>

      <ProjectPager previous={previous} next={next} />
      <div className="h-16 md:h-24" />
    </article>
  )
}
