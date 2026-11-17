import type { Route } from 'next'

/**
 * A photograph hotlinked from Unsplash. Every field except `alt` is copied from the API response
 * when the photo is chosen (scripts/unsplash.mjs); `alt` is written by hand for each placement.
 */
export type Img = {
  /** Unsplash photo id */
  id: string
  /** `urls.raw`, used as the next/image src */
  src: string
  width: number
  height: number
  /** Dominant color, shown in the frame while the photo loads */
  color: string
  alt: string
  credit: {
    name: string
    /** Photographer's Unsplash profile, e.g. https://unsplash.com/@name */
    profileUrl: string
  }
}

export type NavItem = { label: string; href: Route }

export type ProjectCategory = 'Residential' | 'Interior' | 'Commercial' | 'Hospitality'

export type Captioned = { image: Img; caption: string }

/** Every project is a conceptual portfolio piece; the status is part of the type so it can't be dropped. */
export type Project = {
  slug: string
  title: string
  category: ProjectCategory
  location: string
  year: string
  status: 'Conceptual project'
  summary: string
  hero: Img
  /** Short caption for the hero plate, e.g. "Garden facade" */
  heroCaption: string
  overview: string[]
  concept: string[]
  materials: { name: string; note: string }[]
  /** Material detail photograph shown beside the palette */
  materialImage: Captioned
  /** Three photographs, laid out asymmetrically on the detail page */
  gallery: [Captioned, Captioned, Captioned]
}

export type Service = {
  slug: string
  title: string
  summary: string
  intro: string
  description: string
  scope: string[]
  deliverables: string[]
  image: Img
}

export type Stage = {
  number: string
  title: string
  text: string
}

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'image'; image: Img; caption: string }

export type Article = {
  slug: string
  title: string
  excerpt: string
  category: string
  /** ISO date, e.g. 2026-09-18 */
  date: string
  cover: Img
  coverCaption: string
  featured?: boolean
  body: ArticleBlock[]
}
