import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleBody } from '@/components/journal/ArticleBody'
import { ArticleCard, articleMeta } from '@/components/journal/ArticleCard'
import { MetaRow } from '@/components/ui/MetaRow'
import { Plate } from '@/components/ui/Plate'
import { TextLink } from '@/components/ui/TextLink'
import { articles, getArticle, relatedArticles } from '@/data/articles'
import { ogImages } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<'/journal/[slug]'>): Promise<Metadata> {
  const article = getArticle((await params).slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { type: 'article', title: article.title, description: article.excerpt, publishedTime: article.date, images: ogImages(article.cover) },
  }
}

export default async function ArticlePage({ params }: PageProps<'/journal/[slug]'>) {
  const article = getArticle((await params).slug)
  if (!article) notFound()
  const related = relatedArticles(article.slug)

  return (
    <article>
      <header className="px-page pt-10 md:pt-16">
        <div className="grid-editorial items-end gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <p className="animate-fade-up text-meta text-ink-muted">
              <Link href="/journal" className="inline-flex min-h-11 min-w-11 items-center underline decoration-rule underline-offset-4 hover:decoration-ink">
                Journal
              </Link>
              <span aria-hidden="true"> / </span>
              Illustrative article
            </p>
            <MetaRow items={articleMeta(article)} className="mt-4 animate-fade-up" />
            <h1 className="mt-5 animate-fade-up text-hero" style={{ animationDelay: '80ms' }}>
              {article.title}
            </h1>
            <p className="mt-6 max-w-[46ch] animate-fade-up text-lead text-ink-muted" style={{ animationDelay: '200ms' }}>
              {article.excerpt}
            </p>
          </div>
          <Plate
            eager
            image={article.cover}
            ratio="4/5"
            sizes="(width >= 64rem) 38vw, 100vw"
            caption={article.coverCaption}
            className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-8"
            frameClassName="max-h-[80svh]"
          />
        </div>
      </header>

      <div className="px-page py-section">
        <div className="grid-editorial">
          <div className="col-span-4 md:col-span-7 md:col-start-2 lg:col-span-7 lg:col-start-3">
            <ArticleBody blocks={article.body} />
            <p className="mt-14 max-w-[65ch] border-t border-rule pt-6 text-meta text-ink-muted">
              An illustrative article written for the Maison Forma portfolio piece. It describes design ideas, not completed projects
              or real clients.
            </p>
          </div>
        </div>
      </div>

      <section aria-labelledby="more-title" className="ground-ivory px-page py-section">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="more-title" className="text-display">
            More from the journal
          </h2>
          <TextLink href="/journal">Explore the journal</TextLink>
        </div>
        <div className="mt-10 grid border-t border-rule md:grid-cols-2 md:gap-x-[var(--gutter)]">
          {related.map((a) => (
            <ArticleCard key={a.slug} article={a} variant="compact" className="border-b border-rule py-8" />
          ))}
        </div>
      </section>
    </article>
  )
}
