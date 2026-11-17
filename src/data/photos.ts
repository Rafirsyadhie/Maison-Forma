import type { Img } from './types'
import library from './photo-library.json'

export type PhotoKey = keyof typeof library

/**
 * Builds an Img from a curated Unsplash photo plus the alt text for this placement.
 * Keys are typed from the library, so a mistyped or unpicked photo fails the build instead of
 * shipping a placeholder.
 */
export function photo(key: PhotoKey, alt: string): Img {
  const p = library[key]
  return { id: p.id, src: p.src, width: p.width, height: p.height, color: p.color, alt, credit: p.credit }
}
