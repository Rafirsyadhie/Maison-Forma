import type { Article } from '@/data/types'

const WORDS_PER_MINUTE = 220

/** Reading time derived from the article's actual word count, never typed in by hand. */
export function readingMinutes(article: Article) {
  const words = article.body.reduce((sum, block) => sum + block.text.trim().split(/\s+/).length, 0)
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** "18 September 2026". UTC keeps server and client output identical. */
export function formatDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`))
}
