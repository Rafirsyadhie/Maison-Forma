import type { Route } from 'next'
import Link from 'next/link'
import { MetaRow } from '@/components/ui/MetaRow'
import { Plate } from '@/components/ui/Plate'
import type { Article } from '@/data/types'
import { cn } from '@/lib/cn'
import { formatDate, readingMinutes } from '@/lib/content'

export function articleMeta(article: Article) {
  return [
    { label: 'Category', value: article.category },
    { label: 'Published', value: formatDate(article.date) },
    { label: 'Reading time', value: `${readingMinutes(article)} min read` },
  ]
}

/**
 * Featured: large cover above the text. Compact: small cover beside the text, used for the supporting
 * stories. The cover and the title both lead to the article.
 */
export function ArticleCard({ article, variant, className }: { article: Article; variant: 'featured' | 'compact'; className?: string }) {
  const href = `/journal/${article.slug}` as Route
  const featured = variant === 'featured'

  return (
    <article className={cn(featured ? '' : 'grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-5 md:gap-x-6', className)}>
      <Plate
        reveal
        href={href}
        image={article.cover}
        ratio="4/5"
        sizes={featured ? '(width >= 64rem) 46vw, 100vw' : '(width >= 64rem) 16vw, 40vw'}
        caption={featured ? article.coverCaption : undefined}
      />
      <div className={featured ? 'mt-8' : ''}>
        <MetaRow items={articleMeta(article)} />
        <h3 className={cn('mt-3', featured ? 'text-display' : 'text-title')}>
          <Link href={href} className="underline decoration-transparent decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-taupe">
            {article.title}
          </Link>
        </h3>
        <p className={cn('mt-4 text-ink-muted', featured ? 'max-w-[52ch] text-lead' : 'text-body max-md:hidden')}>{article.excerpt}</p>
      </div>
    </article>
  )
}
