import { photo } from './photos'
import type { Project, ProjectCategory } from './types'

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
    overview: [
      'Serene Residence imagines a house for a family of four on a long, narrow plot in South Jakarta. The brief we set ourselves was simple: rooms that stay cool without relying on air conditioning all day, and a garden that can be seen from almost everywhere inside.',
      'The ground floor holds the shared rooms and opens fully to the garden. Bedrooms sit above, behind a screen of timber slats that filters the afternoon sun.',
    ],
    concept: [
      'The house is organised as two layers. A heavy base of hand-laid stone anchors it to the ground and keeps the lower rooms shaded and cool. A lighter timber volume sits on top, wrapped in vertical slats that can be read as a single surface from the street.',
      'Between the two, a deep overhang shelters a continuous terrace. In the rainy season it becomes the most used room in the house.',
    ],
    materials: [
      { name: 'Hand-laid stone', note: 'Irregular local stone for the base walls, laid dry in places to show its depth.' },
      { name: 'Teak slats', note: 'Untreated, left to weather to a soft grey on the upper facade.' },
      { name: 'Honed terrazzo', note: 'Ground-floor floors, cool underfoot and continuous from inside to the terrace.' },
      { name: 'Limewash', note: 'Interior walls in a warm white that shifts with the daylight.' },
    ],
    materialImage: {
      image: photo('serene-material', 'Close-up of a wall of irregular, hand-laid grey stone.'),
      caption: 'Hand-laid stone',
    },
    gallery: [
      {
        image: photo('serene-1', 'House with stone pillars and tall timber-framed windows behind a lawn edged with tropical planting.'),
        caption: 'Entrance facade',
      },
      {
        image: photo('serene-2', 'The house at dusk seen from the garden, its windows lit above a pool and lawn.'),
        caption: 'Garden at dusk',
      },
      {
        image: photo('serene-3', 'White sofa with patterned cushions set against a curved wall of stone.'),
        caption: 'Living room, stone wall',
      },
    ],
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
    overview: [
      'The Solace Apartment is an interior study for a two-bedroom flat on a high floor in Central Jakarta. The existing plan divided a bright east-facing room into small spaces; the concept removes the partitions and lets the morning light run the full depth of the flat.',
    ],
    concept: [
      'Everything that would usually clutter the room is drawn into one long wall of oak joinery: storage, a fold-down desk, the kitchen and a bench for the dining table. With that wall in place, the rest of the room can stay almost empty.',
      'Colour comes from the materials themselves rather than paint. Oiled oak, undyed linen and a pale limewash give the space a warm, even tone that changes through the day.',
    ],
    materials: [
      { name: 'Oiled oak', note: 'Joinery, table and floor, finished with oil so it can be repaired rather than replaced.' },
      { name: 'Undyed linen', note: 'Curtains and upholstery that soften the light from the east windows.' },
      { name: 'Limewash', note: 'Walls and ceiling in one warm white.' },
      { name: 'Glazed ceramic', note: 'A single coloured note in the kitchen, in hand-made tiles and tableware.' },
    ],
    materialImage: {
      image: photo('solace-material', 'Warm sunlight falling across a curved oak cabinet and a wooden floor.'),
      caption: 'Oiled oak joinery',
    },
    gallery: [
      {
        image: photo('solace-1', 'Sunlight crossing a fluted timber counter with wooden stools and open shelving.'),
        caption: 'Breakfast counter',
      },
      {
        image: photo('solace-2', 'Wooden dining table with a vase of flowers beside tall oak shelving.'),
        caption: 'Dining and shelving',
      },
      {
        image: photo('solace-3', 'Steaming yellow ceramic bowl on a table in soft, warm light.'),
        caption: 'Morning light, kitchen table',
      },
    ],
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
    overview: [
      'Forma Coffee House is a concept for a small café in a former shophouse in Bandung: four metres wide and almost twenty deep. Rather than fight the proportions, the design leans into them.',
    ],
    concept: [
      'Timber slats line both long walls and the ceiling, turning the narrow room into a single warm tunnel that draws people towards the counter at the back. Shared tables run down the centre, so the room works as well for one person with a laptop as for a group.',
      'Light is kept low along the walls and brighter over the tables, which makes the space feel wider than it is.',
    ],
    materials: [
      { name: 'Pine slats', note: 'Walls and ceiling, lightly oiled, with gaps that hide lighting and acoustic lining.' },
      { name: 'Polished concrete', note: 'A durable floor that carries the warm light from the walls.' },
      { name: 'Solid timber', note: 'Shared tables and stools built from thick, simple sections.' },
    ],
    materialImage: {
      image: photo('forma-material', 'Close-up of the bark and grain of an untreated tree trunk.'),
      caption: 'Timber, untreated',
    },
    gallery: [
      {
        image: photo('forma-1', 'Wooden table and chairs in a sunlit room beside a slatted timber wall.'),
        caption: 'Window tables',
      },
      {
        image: photo('forma-2', 'Café interior with wooden tables, bench seating and a round window set in a timber wall.'),
        caption: 'Bench seating',
      },
      {
        image: photo('forma-3', 'Room with small tables and chairs beside a tall window, with afternoon shadows on the wall.'),
        caption: 'Corner by the window',
      },
    ],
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
    overview: [
      'Nara Retreat is a concept for six guest pavilions on a sloping site near Ubud. Each pavilion is a separate building, linked by covered walkways around a shared courtyard and pool.',
    ],
    concept: [
      'Deep timber roofs do most of the work. They shade the walls, carry the heavy rain away from the paths and give every pavilion a sheltered veranda facing the courtyard.',
      'The buildings stay low and open so the planting can grow between them. Over time, the garden is meant to become the dominant presence on the site.',
    ],
    materials: [
      { name: 'Ironwood', note: 'Roof structure and walkways, chosen for its resistance to rain and insects.' },
      { name: 'Volcanic stone', note: 'Paths and pool edges, porous and cool in the sun.' },
      { name: 'Woven rattan', note: 'Screens and lamp shades made by local craftspeople.' },
    ],
    materialImage: {
      image: photo('nara-material', 'Close-up of a woven rattan lamp shade.'),
      caption: 'Woven rattan',
    },
    gallery: [
      {
        image: photo('nara-1', 'Covered timber walkway beside a courtyard pool and planted lawn.'),
        caption: 'Pavilion walkway',
      },
      {
        image: photo('nara-2', 'Pool beside a timber pavilion with a table and chairs, surrounded by dense tropical planting.'),
        caption: 'Pool pavilion',
      },
      {
        image: photo('nara-3', 'Paved walkway between tropical plants leading to an infinity pool.'),
        caption: 'Path to the pool',
      },
    ],
  },
  {
    slug: 'linea-workspace',
    title: 'Linea Workspace',
    category: 'Commercial',
    location: 'Jakarta',
    year: '2025',
    status: 'Conceptual project',
    summary: 'A studio office for a small creative team, built around timber, glass partitions and plenty of daylight.',
    hero: photo('project-linea-hero', 'Office interior with glass partitions, timber surfaces and indoor plants.'),
    heroCaption: 'Studio floor',
    overview: [
      'Linea Workspace imagines an office for a team of around twenty people on one floor of a Jakarta building. The aim is a workplace that feels closer to a home than to a corporate office.',
    ],
    concept: [
      'Glass partitions keep meeting rooms visually open, so daylight reaches the middle of the plan. Timber is used wherever people touch the building: desks, door frames, shelving and the long reception counter.',
      'Quiet corners with soft seating sit at the edges of the floor, giving people somewhere to step away from their desks without leaving the office.',
    ],
    materials: [
      { name: 'White oak', note: 'Reception counter, shelving and desks.' },
      { name: 'Veined marble', note: 'Counter tops in the kitchen and reception.' },
      { name: 'Clear glass', note: 'Meeting-room partitions in slim timber frames.' },
      { name: 'Bouclé upholstery', note: 'Soft seating in the quiet corners.' },
    ],
    materialImage: {
      image: photo('linea-material', 'A person walking past curved oak shelving and marble counters, blurred by motion.'),
      caption: 'Oak and marble',
    },
    gallery: [
      {
        image: photo('linea-1', 'Interior with warm oak walls, curved shelving and a marble counter.'),
        caption: 'Reception counter',
      },
      {
        image: photo('linea-2', 'Meeting area with wood-panelled walls, a table and framed artwork.'),
        caption: 'Meeting room',
      },
      {
        image: photo('linea-3', 'Textured brown sofa caught in a sharp band of sunlight.'),
        caption: 'Lounge',
      },
    ],
  },
  {
    slug: 'teras-house',
    title: 'Teras House',
    category: 'Residential',
    location: 'Lombok',
    year: '2024',
    status: 'Conceptual project',
    summary: 'A white coastal house of stacked terraces, where every room opens onto shade, a pool or the garden.',
    hero: photo('project-teras-hero', 'White modern house with a red accent wall beside a swimming pool and lawn.'),
    heroCaption: 'Pool terrace',
    overview: [
      'Teras House is a concept for a holiday home on the coast of Lombok. The house is designed for long stays with family and friends, so the outdoor spaces matter as much as the rooms.',
    ],
    concept: [
      'The house steps back on each floor, so every level has its own terrace on the roof of the one below. White render reflects the strong coastal sun, and a single coloured wall marks the entrance.',
      'At ground level, the living room, deck and pool run together as one long space that can be fully opened in the dry season.',
    ],
    materials: [
      { name: 'White render', note: 'A lime-based render that reflects the sun and can be renewed easily.' },
      { name: 'Hardwood decking', note: 'Around the pool and on the terraces.' },
      { name: 'Local stone', note: 'Garden walls, softened over time by climbing plants.' },
    ],
    materialImage: {
      image: photo('teras-material', 'Green vines with heart-shaped leaves growing over a textured stone wall.'),
      caption: 'Stone and creeper',
    },
    gallery: [
      {
        image: photo('teras-1', 'Two lounge chairs on a wooden deck beside a swimming pool and a small hot tub.'),
        caption: 'Deck and pool',
      },
      {
        image: photo('teras-2', 'Four beige lounge chairs on a lawn beside the house.'),
        caption: 'Garden loungers',
      },
      {
        image: photo('teras-3', 'White upper floor of the house with a glass balcony against a clear blue sky.'),
        caption: 'Upper terrace',
      },
    ],
  },
]

export const categories: ProjectCategory[] = ['Residential', 'Interior', 'Commercial', 'Hospitality']

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

/** Previous and next project in list order, wrapping around at the ends. */
export function adjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  const n = projects.length
  return { previous: projects[(i - 1 + n) % n]!, next: projects[(i + 1) % n]! }
}

/** Two other projects, same category first. */
export function relatedProjects(slug: string, count = 2) {
  const current = getProject(slug)
  const others = projects.filter((p) => p.slug !== slug)
  return [...others.filter((p) => p.category === current?.category), ...others.filter((p) => p.category !== current?.category)].slice(0, count)
}
