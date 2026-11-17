import type { NavItem } from './types'

export const site = {
  name: 'Maison Forma',
  tagline: 'Spaces shaped with intention.',
  statement: 'A thoughtful approach to living.',
  description:
    'A conceptual architecture and interior design studio in Jakarta, working on homes, hospitality and commercial spaces.',
  /** Shown site-wide so no visitor mistakes the studio, its projects or its contact details for real ones. */
  disclosure:
    'Maison Forma is a fictional studio created as a design portfolio piece. Projects, articles and contact details are illustrative.',
  location: 'Jakarta, Indonesia',
  /** .example is a reserved test domain (RFC 2606), so this address cannot belong to a real business. */
  email: 'hello@maisonforma.example',
  /** No live accounts exist, so these are listed as text, never as links. */
  social: ['Instagram', 'Pinterest', 'LinkedIn'],
} as const

export const nav: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
]
