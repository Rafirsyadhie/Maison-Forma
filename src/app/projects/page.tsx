import type { Metadata } from 'next'
import { Suspense } from 'react'
import { CtaBand } from '@/components/layout/CtaBand'
import { PageIntro } from '@/components/layout/PageIntro'
import { ProjectFilter, ProjectFilterView } from '@/components/projects/ProjectFilter'
import { categories, projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Six conceptual projects across homes, interiors, cafés, workplaces and hospitality.',
}

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Projects"
        title="Places for living, working and staying."
        lead={
          <>
            <p>Six conceptual projects across homes, interiors, cafés, workplaces and hospitality, each shaped by a different site and climate.</p>
            <p className="mt-4 text-small">All projects are conceptual. Photography is licensed from Unsplash to illustrate each idea.</p>
          </>
        }
      />
      <section aria-labelledby="gallery-title" className="px-page pb-section">
        {/* Keeps the outline h1 > h2 > h3 for the project titles; the filter bar already labels the section visually. */}
        <h2 id="gallery-title" className="sr-only">
          Project gallery
        </h2>
        <Suspense fallback={<ProjectFilterView projects={projects} categories={categories} active="All" />}>
          <ProjectFilter projects={projects} categories={categories} />
        </Suspense>
      </section>
      <CtaBand />
    </>
  )
}
