import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectPager } from '@/components/projects/ProjectPager'
import { Plate, type Ratio } from '@/components/ui/Plate'
import { FadeIn } from '@/components/ui/Reveal'
import { adjacentProjects, getProject, projects, relatedProjects } from '@/data/projects'
import { cn } from '@/lib/cn'
import { CONTENT_WIDTH_SIZES, ogImages, ratioFor } from '@/lib/content'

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

type Slot = { ratio: Ratio; className: string; sizes: string }

// Gallery slots: landscape photos take the wider spans. Each slot carries its ratio, columns and a
// sizes hint capped at the 1320px content width (7 of 12 columns ~ 760px, 5 ~ 540px, 4 ~ 430px).
const wide = '(width >= 90rem) 760px, (width >= 64rem) 54vw, 100vw'
const medium = '(width >= 90rem) 540px, (width >= 64rem) 38vw, (width >= 48rem) 62vw, 100vw'
const narrow = '(width >= 90rem) 430px, (width >= 64rem) 30vw, (width >= 48rem) 62vw, 100vw'

const middle: Slot = { ratio: '4/5', className: 'col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9 lg:mt-40', sizes: narrow }

const gallerySlots: { landscape: Slot; portrait: Slot }[] = [
  {
    landscape: { ratio: '3/2', className: 'col-span-4 md:col-span-8 lg:col-span-7', sizes: wide },
    portrait: { ratio: '4/5', className: 'col-span-4 md:col-span-5 lg:col-span-5', sizes: medium },
  },
  // The middle plate is always tall and dropped below its neighbour's top edge, whatever the photo.
  { landscape: middle, portrait: middle },
  {
    landscape: { ratio: '3/2', className: 'col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-3', sizes: wide },
    portrait: { ratio: '4/5', className: 'col-span-4 md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-3', sizes: narrow },
  },
]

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
        sizes={CONTENT_WIDTH_SIZES}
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
            const slot = gallerySlots[i]![ratioFor(item.image) === '3/2' ? 'landscape' : 'portrait']
            return (
              <Plate
                key={item.image.id}
                reveal
                image={item.image}
                ratio={slot.ratio}
                sizes={slot.sizes}
                label={`Plate ${String(i + 2).padStart(2, '0')}`}
                caption={item.caption}
                className={slot.className}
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
                <div key={m.name} className="grid gap-2 border-t border-rule py-6 md:grid-cols-[14rem_1fr] md:gap-6">
                  <dt className="font-display text-title">{m.name}</dt>
                  <dd className="text-body text-ink-muted md:pt-1">{m.note}</dd>
                </div>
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
