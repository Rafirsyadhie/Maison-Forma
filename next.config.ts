import path from 'node:path'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Pin the root to this folder; an unrelated lockfile higher up (in the home folder) would otherwise be considered.
  turbopack: {
    root: path.join(__dirname),
  },
  // Internal links are checked against the real route list at build time.
  typedRoutes: true,
  poweredByHeader: false,
  images: {
    // Photos are hotlinked from images.unsplash.com, as the Unsplash API guidelines require.
    // Unsplash's CDN does the resizing and format negotiation, not the Next.js optimizer.
    loader: 'custom',
    loaderFile: './src/lib/unsplash-loader.ts',
  },
}

export default nextConfig
