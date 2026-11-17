import type { Service, Stage } from './types'

export const services: Service[] = [
  {
    slug: 'architecture',
    title: 'Architecture Design',
    summary: 'New homes and buildings, from the first site study and massing through to construction drawings.',
  },
  {
    slug: 'interiors',
    title: 'Interior Design',
    summary: 'Interiors planned from the inside out: layout, joinery, lighting, materials and furniture.',
  },
  {
    slug: 'commercial',
    title: 'Commercial Spaces',
    summary: 'Cafés, workplaces and hospitality interiors designed around how guests and staff move through a day.',
  },
  {
    slug: 'visualization',
    title: '3D Visualization',
    summary: 'Renderings and walkthroughs that let you test a design, its light and its materials before anything is built.',
  },
]

export const stages: Stage[] = [
  {
    number: '01',
    title: 'Discover',
    text: "Understand the client's vision, lifestyle, requirements, and context.",
  },
  {
    number: '02',
    title: 'Concept',
    text: 'Translate the discovery process into a creative direction and initial design concept.',
  },
  {
    number: '03',
    title: 'Design',
    text: 'Develop the architectural and interior design through detailed planning, materials, and visualization.',
  },
  {
    number: '04',
    title: 'Realization',
    text: 'Coordinate the final design process and support the transition from concept to completed space.',
  },
]
