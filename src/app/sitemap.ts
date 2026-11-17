import type { MetadataRoute } from 'next'
import { articles } from '@/data/articles'
import { projects } from '@/data/projects'
import { siteUrl } from '@/lib/env'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/services', '/projects', '/journal', '/contact']
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}` })),
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}` })),
    ...articles.map((a) => ({ url: `${siteUrl}/journal/${a.slug}`, lastModified: a.date })),
  ]
}
