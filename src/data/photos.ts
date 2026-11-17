import type { Img } from './types'
import library from './photo-library.json'

export type PhotoKey = keyof typeof library

// Keys are typed from the library, so a mistyped or unpicked photo fails the build.
export function photo(key: PhotoKey, alt: string): Img {
  const p = library[key]
  return { id: p.id, src: p.src, width: p.width, height: p.height, color: p.color, alt, credit: p.credit }
}
