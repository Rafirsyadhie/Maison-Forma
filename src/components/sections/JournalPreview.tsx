import { ArticleCard } from '@/components/journal/ArticleCard'
import { FadeIn, RevealLines } from '@/components/ui/Reveal'
import { TextLink } from '@/components/ui/TextLink'
import { articles, featuredArticle } from '@/data/articles'

/** One featured story on the left; two supporting stories stacked on the right, divided by hairlines. */
export function JournalPreview() {
  const supporting = articles.filter((a) => a.slug !== featuredArticle.slug).slice(0, 2)

  return (
    <section aria-labelledby="journal-title" className="px-page py-section">
      <div className="grid-editorial items-end gap-y-8">
        <RevealLines
          id="journal-title"
          lines={['Notes on spaces', 'and living.']}
          className="col-span-4 text-display md:col-span-6 lg:col-span-6"
        />
        <FadeIn className="col-span-4 md:col-span-2 md:justify-self-end lg:col-span-3 lg:col-start-10">
          <TextLink href="/journal">Explore the journal</TextLink>
        </FadeIn>
      </div>

      <div className="grid-editorial mt-14 gap-y-14 md:mt-20">
        <ArticleCard article={featuredArticle} variant="featured" className="col-span-4 md:col-span-8 lg:col-span-6" />
        <div className="col-span-4 divide-y divide-rule border-y border-rule md:col-span-8 lg:col-span-5 lg:col-start-8 lg:self-start">
          {supporting.map((article) => (
            <ArticleCard key={article.slug} article={article} variant="compact" className="py-8" />
          ))}
        </div>
      </div>
    </section>
  )
}
