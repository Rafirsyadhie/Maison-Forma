import { photo } from './photos'
import type { Service, Stage } from './types'

export const services: Service[] = [
  {
    slug: 'architecture',
    title: 'Architecture Design',
    summary: 'New homes and buildings, from the first site study and massing through to construction drawings.',
    intro: 'Buildings shaped by their site, their climate and the people who will live in them.',
    description:
      'We begin every building with the land it sits on: the path of the sun, the prevailing breeze, the trees worth keeping and the views worth framing. From there we develop the massing, the plan and the details together, so the finished building reads as one idea rather than a collection of decisions.',
    scope: ['Site and climate study', 'Concept and massing options', 'Planning and permit drawings', 'Detailed design and specification', 'Construction drawings'],
    deliverables: ['Site analysis report', 'Concept design document', 'Permit drawing set', 'Construction drawing set', 'Material and finish schedule'],
    image: photo('service-architecture', 'White concrete house with a vertical timber-clad upper floor against a cloudy sky.'),
  },
  {
    slug: 'interiors',
    title: 'Interior Design',
    summary: 'Interiors planned from the inside out: layout, joinery, lighting, materials and furniture.',
    intro: 'Rooms planned around daily life, then finished with materials that age well.',
    description:
      'Interior design for us starts with the plan: how a household moves through the day, where things are stored and where the light falls. Joinery, lighting and finishes follow from that, and furniture is chosen or designed last, to suit the room rather than fill it.',
    scope: ['Space planning', 'Joinery design', 'Lighting design', 'Material and colour palette', 'Furniture and fittings selection'],
    deliverables: ['Layout plans', 'Joinery drawings', 'Lighting plan', 'Material sample board', 'Furniture schedule'],
    image: photo('service-interiors', 'Grey chaise sofa beside tall windows in a double-height living room at dusk.'),
  },
  {
    slug: 'commercial',
    title: 'Commercial Spaces',
    summary: 'Cafés, workplaces and hospitality interiors designed around how guests and staff move through a day.',
    intro: 'Cafés, offices and hospitality spaces that work as well behind the counter as in front of it.',
    description:
      'A commercial space has two audiences: the guests who visit and the staff who work there every day. We map both journeys early, then design the layout, seating, service areas and atmosphere so the space runs smoothly at its busiest hour and still feels calm when it is quiet.',
    scope: ['Brief and operations review', 'Layout and circulation planning', 'Interior concept and branding fit', 'Fixtures and seating design', 'Coordination with consultants and contractors'],
    deliverables: ['Operational layout plan', 'Interior concept document', 'Fixture and furniture drawings', 'Finish schedule', 'Site coordination notes'],
    image: photo('service-commercial', 'Café interior with a long counter, bar stools and pendant lights.'),
  },
  {
    slug: 'visualization',
    title: '3D Visualization',
    summary: 'Renderings and walkthroughs that let you test a design, its light and its materials before anything is built.',
    intro: 'Images and models that let you understand a design before construction begins.',
    description:
      'Drawings can be hard to read. We use 3D models, still renderings and physical models to test proportions, light and materials at each stage of a project, and to help everyone involved see the same building before a decision is made.',
    scope: ['3D modelling of the design', 'Daylight and shadow studies', 'Material and lighting studies', 'Still renderings', 'Physical study models'],
    deliverables: ['Rendered images', 'Daylight study sequence', 'Walkthrough animation', 'Study model'],
    image: photo('service-visualization', 'Pale wooden architectural model of a row of houses on a white table.'),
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
