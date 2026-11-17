import { photo } from './photos'
import type { Project } from './types'

// Conceptual portfolio projects. No clients, budgets or outcomes are implied.
// Photography is licensed from Unsplash and illustrates each concept; it does not show built work.
export const projects: Project[] = [
  {
    slug: 'serene-residence',
    title: 'Serene Residence',
    category: 'Residential',
    location: 'South Jakarta',
    year: '2025',
    status: 'Conceptual project',
    summary: 'A family house of timber and stone, arranged around a planted garden that cools the rooms facing it.',
    hero: photo(
      'project-serene-hero',
      'Two-storey house with a slatted timber upper floor above a stone base, set among palms and lawn.',
    ),
    heroCaption: 'Garden facade',
  },
  {
    slug: 'the-solace-apartment',
    title: 'The Solace Apartment',
    category: 'Interior',
    location: 'Central Jakarta',
    year: '2025',
    status: 'Conceptual project',
    summary: 'An apartment interior built from oak, linen and limewash, planned so the morning sun reaches the dining table.',
    hero: photo('project-solace-hero', 'Sunlit dining area with wooden chairs, a fluted table and built-in timber shelving.'),
    heroCaption: 'Dining room',
  },
  {
    slug: 'forma-coffee-house',
    title: 'Forma Coffee House',
    category: 'Commercial',
    location: 'Bandung',
    year: '2024',
    status: 'Conceptual project',
    summary: 'A long, narrow café lined in timber slats, with shared tables that run the length of the room.',
    hero: photo('project-forma-hero', 'Long, narrow café with timber tables and stools between slatted wooden walls.'),
    heroCaption: 'Main hall',
  },
  {
    slug: 'nara-retreat',
    title: 'Nara Retreat',
    category: 'Hospitality',
    location: 'Ubud, Bali',
    year: '2026',
    status: 'Conceptual project',
    summary: 'A small retreat of guest pavilions set around a courtyard pool, shaded by deep timber roofs.',
    hero: photo('project-nara-hero', 'Courtyard of a tropical villa with a pool, a single tree and timber-framed walkways.'),
    heroCaption: 'Courtyard pool',
  },
]
