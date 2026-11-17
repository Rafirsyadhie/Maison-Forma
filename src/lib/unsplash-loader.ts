'use client'

import type { ImageLoaderProps } from 'next/image'

const UNSPLASH_ORIGIN = 'https://images.unsplash.com/'

/**
 * next/image loader for hotlinked Unsplash photos. `src` is the photo's `urls.raw` value from the API,
 * which keeps its `ixid` tracking parameter; Unsplash's CDN handles the width, quality and format
 * (auto=format serves AVIF or WebP when the browser accepts them).
 */
export default function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  if (!src.startsWith(UNSPLASH_ORIGIN)) return src

  const url = new URL(src)
  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality ?? 75))
  url.searchParams.set('auto', 'format')
  url.searchParams.set('fit', 'max')
  return url.toString()
}
