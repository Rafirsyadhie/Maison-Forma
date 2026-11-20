import type { Article, Captioned, Img, Project } from '@/data/types'
import type { Ratio } from '@/components/ui/Plate'

/**
 * sizes hint for a plate spanning the full content width. Mirrors the page frame in globals.css:
 * --content-max (82.5rem = 1320px) and --page-margin (1.25rem / 2rem / 3.75rem). Update both together.
 */
export const CONTENT_WIDTH_SIZES =
  '(width >= 90rem) 1320px, (width >= 64rem) calc(100vw - 7.5rem), (width >= 48rem) calc(100vw - 4rem), calc(100vw - 2.5rem)'

/** Portrait sources go in a 4:5 frame, landscape ones in 3:2, so crops never cut away most of a photo. */
export function ratioFor(image: Img): Ratio {
  return image.width > image.height * 1.1 ? '3/2' : '4/5'
}

const isLandscape = (c: Captioned) => ratioFor(c.image) === '3/2'

/**
 * A project's gallery in page order (Plates 02 to 04): a landscape photo, if any, leads so it takes
 * the wide side of the first pair. Shared by the page layout and the lightbox so both agree.
 */
export function orderedGallery(project: Project): [Captioned, Captioned, Captioned] {
  return [...project.gallery].sort((x, y) => Number(isLandscape(y)) - Number(isLandscape(x))) as [Captioned, Captioned, Captioned]
}

/** A 1200×630 JPEG crop for Open Graph, served by Unsplash's CDN (crawlers don't accept AVIF). */
export function ogImages(image: Img) {
  const url = new URL(image.src)
  for (const [k, v] of Object.entries({ w: '1200', h: '630', fit: 'crop', fm: 'jpg', q: '75' })) url.searchParams.set(k, v)
  return [{ url: url.toString(), width: 1200, height: 630, alt: image.alt }]
}

const WORDS_PER_MINUTE = 220

/** Reading time derived from the article's actual word count, never typed in by hand. */
export function readingMinutes(article: Article) {
  const words = article.body.reduce((sum, block) => (block.type === 'image' ? sum : sum + block.text.trim().split(/\s+/).length), 0)
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** "18 September 2026". UTC keeps server and client output identical. */
export function formatDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`))
}
