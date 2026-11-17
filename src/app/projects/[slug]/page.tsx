import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PendingPage } from '@/components/layout/PendingPage'
import { projects } from '@/data/projects'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  return { title: projects.find((p) => p.slug === slug)?.title }
}

export default async function Page({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()
  return <PendingPage title={project.title} eyebrow={`${project.status} · in progress`} />
}
