import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PendingPage } from '@/components/layout/PendingPage'
import { articles } from '@/data/articles'

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<'/journal/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  return { title: articles.find((a) => a.slug === slug)?.title }
}

export default async function Page({ params }: PageProps<'/journal/[slug]'>) {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) notFound()
  return <PendingPage title={article.title} eyebrow="Article · in progress" />
}
