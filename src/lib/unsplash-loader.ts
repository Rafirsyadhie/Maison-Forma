'use client'

import type { ImageLoaderProps } from 'next/image'

const UNSPLASH_ORIGIN = 'https://images.unsplash.com/'

// `src` is the API's urls.raw, which must keep its ixid tracking parameter.
// Unsplash's CDN does the resizing; auto=format serves AVIF or WebP where accepted.
export default function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  if (!src.startsWith(UNSPLASH_ORIGIN)) return src

  const url = new URL(src)
  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality ?? 75))
  url.searchParams.set('auto', 'format')
  url.searchParams.set('fit', 'max')
  return url.toString()
}
