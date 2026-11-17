import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { ArticleCard, articleMeta } from '@/components/journal/ArticleCard'
import { CtaBand } from '@/components/layout/CtaBand'
import { PageIntro } from '@/components/layout/PageIntro'
import { MetaRow } from '@/components/ui/MetaRow'
import { Plate } from '@/components/ui/Plate'
import { FadeIn } from '@/components/ui/Reveal'
import { articlesByDate, featuredArticle } from '@/data/articles'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Short essays on materials, light and the way we live in buildings.',
}

export default function JournalPage() {
  const featured = featuredArticle
  const rest = articlesByDate.filter((a) => a.slug !== featured.slug)
  const href = `/journal/${featured.slug}` as Route

  return (
    <>
      <PageIntro
        eyebrow="Journal"
        title="Notes on spaces and living."
        lead="Short essays on materials, light and the way we live in buildings. Written for this portfolio piece, they set out the studio's design thinking."
      />

      <section aria-labelledby="featured-title" className="px-page pb-section">
        <div className="grid-editorial items-center gap-y-10 border-t border-rule pt-12">
          <Plate
            reveal
            href={href}
            image={featured.cover}
            ratio="4/5"
            sizes="(width >= 64rem) 40vw, 100vw"
            label="Featured"
            caption={featured.coverCaption}
            className="col-span-4 md:col-span-5 lg:col-span-5"
          />
          <FadeIn className="col-span-4 md:col-span-7 lg:col-span-6 lg:col-start-7">
            <MetaRow items={articleMeta(featured)} />
            <h2 id="featured-title" className="mt-4 text-display">
              <Link href={href} className="underline decoration-transparent decoration-1 underline-offset-8 transition-[text-decoration-color] duration-300 hover:decoration-taupe">
                {featured.title}
              </Link>
            </h2>
            <p className="mt-6 max-w-[48ch] text-lead text-ink-muted">{featured.excerpt}</p>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="all-articles-title" className="px-page pb-section">
        <h2 id="all-articles-title" className="text-title">
          All articles
        </h2>
        <div className="mt-8 grid border-t border-rule md:grid-cols-2 md:gap-x-[var(--gutter)]">
          {rest.map((article) => (
            <ArticleCard key={article.slug} article={article} variant="compact" className="border-b border-rule py-8" />
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
