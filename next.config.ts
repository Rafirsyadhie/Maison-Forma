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
    // Finer steps than the default jump from 1200 to 1920, so common desktop widths (1280-1680)
    // get a file close to their size instead of a 1920px one.
    deviceSizes: [640, 750, 828, 1080, 1280, 1440, 1680, 1920, 2560, 3840],
  },
}

export default nextConfig
