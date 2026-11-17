import { photo } from './photos'
import type { Article } from './types'

// Illustrative journal articles written for this portfolio piece. They express the fictional studio's
// design views; they make no claims about real clients, projects or measured results.
export const articles: Article[] = [
  {
    slug: 'the-beauty-of-imperfect-materials',
    title: 'The Beauty of Imperfect Materials',
    excerpt:
      'Why we prefer stone with visible pores, limewash that shifts with the light, and timber that will change colour over the years.',
    category: 'Materials',
    date: '2026-09-18',
    cover: photo('journal-imperfect-materials', 'Close-up of tan sedimentary stone with a swirling, uneven texture.'),
    coverCaption: 'Natural stone, close up',
    body: [
      {
        type: 'p',
        text: 'A sheet of high-gloss laminate looks the same on the day it is installed and on the day it is replaced. Nothing about it records the years in between. The materials we return to most often do the opposite: they carry marks, they shift with the light, and they change as a household lives with them.',
      },
      { type: 'h2', text: 'Stone that shows where it came from' },
      {
        type: 'p',
        text: 'Travertine, with its open pores and uneven banding, is a good example. A common instinct is to specify a filled, polished finish so the surface reads as one flat colour. We usually suggest a honed finish instead, leaving a few of the voids open. Underfoot it feels softer, and in low morning light the floor reads as stone rather than as a print of stone.',
      },
      {
        type: 'image',
        image: photo('inline-materials', 'Wall of rough-hewn rectangular stone blocks with deep mortar joints.'),
        caption: 'Rough-hewn stone, each block slightly different',
      },
      { type: 'h2', text: 'Finishes that move with the day' },
      {
        type: 'p',
        text: 'Limewash behaves in a similar way. Because it is brushed on in thin layers, it never dries to a perfectly even tone. On a north-facing wall it can look almost grey before noon and warm by late afternoon. That variation is the reason to use it. A flat emulsion would hold one colour all day and give the room less to respond to.',
      },
      {
        type: 'p',
        text: 'Timber asks for the most patience. Oiled oak and teak darken and soften as they are handled, and a dining table will slowly show where people tend to sit. We detail joinery with this in mind: generous edges that can take a knock, solid sections that can be sanded back, and surfaces that can be re-oiled instead of refinished.',
      },
      { type: 'h2', text: 'Designing for wear, not against it' },
      {
        type: 'p',
        text: 'None of this means accepting poor workmanship. Imperfect materials still need precise detailing, careful junctions and good drainage. The difference lies in what the design expects of a material. Instead of asking a surface to stay unchanged, we ask how it will look in ten years, and whether that version will be better than the first.',
      },
      {
        type: 'p',
        text: "In a tropical climate like Jakarta's, the question matters even more. Humidity, strong sun and heavy rain are hard on finishes that depend on staying pristine. Materials that are allowed to weather tend to age more gracefully here, and they need replacing less often over the life of a building.",
      },
    ],
  },
  {
    slug: 'designing-spaces-around-natural-light',
    title: 'Designing Spaces Around Natural Light',
    excerpt: 'Notes on orientation, shading and the order in which we place rooms, written for a city with more sun than it needs.',
    category: 'Light',
    date: '2026-10-07',
    featured: true,
    cover: photo(
      'journal-natural-light',
      'Two textured clay vases holding dry branches beside a sunlit window and a pale linen curtain.',
    ),
    coverCaption: 'Morning light, east window',
    body: [
      {
        type: 'p',
        text: 'Most lighting plans begin with fixtures. Ours begin with a sun path. Before we draw a single room, we look at where light enters a site at different hours and in different months, and which of those hours a household actually spends at home.',
      },
      { type: 'h2', text: 'Too much light is also a design problem' },
      {
        type: 'p',
        text: "Close to the equator, the challenge is rarely a shortage of daylight. Jakarta's sun stands high for most of the year, and unshaded glass facing east or west can turn a living room into a greenhouse by mid-morning. Deep roof overhangs, timber screens and planted courtyards keep the brightness while cutting the heat that arrives with it.",
      },
      {
        type: 'image',
        image: photo('inline-light', 'Diagonal bars of sunlight and shadow falling across a textured plaster surface.'),
        caption: 'Filtered light on plaster',
      },
      { type: 'h2', text: 'Placing rooms by the hour' },
      {
        type: 'p',
        text: 'Once the light is mapped, rooms can be arranged around it. A kitchen and breakfast table benefit from soft eastern light. Bedrooms often suit a quieter orientation. Living spaces used mostly in the evening can sit where the late sun is filtered through planting before it reaches the glass.',
      },
      {
        type: 'p',
        text: 'Inside, the choice of surfaces decides what happens to that light next. Pale limewashed walls and honed stone spread it gently across a room. Dark timber absorbs it and gives a space a lower, calmer mood. We often combine the two, so that a single room holds both a bright edge and a shaded corner.',
      },
      { type: 'h2', text: 'Light that changes' },
      {
        type: 'p',
        text: 'A room lit only by fixed downlights looks the same at nine in the morning and at four in the afternoon. A room shaped around daylight shifts through the day: shadows lengthen across the floor, a screen throws a pattern onto the wall, the plaster warms in colour. Each change is small, but together they are a large part of what makes a space feel lived in.',
      },
    ],
  },
  {
    slug: 'the-quiet-elegance-of-minimalist-living',
    title: 'The Quiet Elegance of Minimalist Living',
    excerpt: 'Minimalism is often read as having less. In practice it means deciding carefully what stays, and giving those things room.',
    category: 'Living',
    date: '2026-10-29',
    cover: photo(
      'journal-minimalist-living',
      'Cream sofa with soft cushions against warm timber wall panelling, beside a sheer curtain.',
    ),
    coverCaption: 'Living room, timber panelling',
    body: [
      {
        type: 'p',
        text: 'The word minimalism has picked up a reputation for cold white rooms and empty shelves. That is not the version we find useful. For us, a minimal interior is one where every object has been chosen, and where the room leaves enough space around those objects for them to be noticed.',
      },
      { type: 'h2', text: 'Storage first, decoration later' },
      {
        type: 'p',
        text: 'Calm rooms usually come from good storage rather than restraint alone. Full-height joinery, cupboards that close flush with the wall and a proper place for everyday clutter do more for a quiet interior than any styling decision. We plan storage early, before furniture and finishes, because it shapes the walls themselves.',
      },
      {
        type: 'image',
        image: photo('inline-minimal', 'Living room with warm wood panelling, a backlit mirror and a pale dining area beyond.'),
        caption: 'Timber panelling and a restrained palette',
      },
      { type: 'h2', text: 'Fewer materials, used well' },
      {
        type: 'p',
        text: 'Limiting the palette to a few materials gives each one more presence. A room built from oak, limewash and one natural stone can feel richer than a room that combines many finishes, because the eye has time to settle on texture: the grain of the timber, the brush marks in the plaster, the veining in the stone.',
      },
      {
        type: 'p',
        text: 'Furniture follows the same logic. A single well-made sofa, a solid table and a pair of chairs that stay comfortable for hours will outlast a room full of pieces bought to fill space.',
      },
      { type: 'h2', text: 'Room to live' },
      {
        type: 'p',
        text: "A minimal home still has to work for the people in it. Children's drawings, books in use and a favourite chair that matches nothing are part of a household. The aim is not to hide them, but to give the room a background calm enough that these personal things read as part of the story rather than as clutter.",
      },
    ],
  },
  {
    slug: 'courtyards-and-the-tropical-house',
    title: 'Courtyards and the Tropical House',
    excerpt: 'An open room at the centre of a house can do more for comfort than any machine. Notes on shade, air and privacy.',
    category: 'Architecture',
    date: '2026-11-05',
    cover: photo('journal-courtyards', 'Concrete house wall beside a grassy courtyard and a paved path, seen from above.'),
    coverCaption: 'Courtyard and path',
    body: [
      {
        type: 'p',
        text: 'Long before air conditioning, houses across Southeast Asia kept cool by opening up rather than closing in. The courtyard is one of the oldest ways to do it, and we think it deserves a larger place in contemporary homes.',
      },
      { type: 'h2', text: 'Moving air through the plan' },
      {
        type: 'p',
        text: 'A courtyard gives every surrounding room a second side to open. Warm air rises out of the open centre and draws cooler air in through the rooms, so a breeze can move through the house even on a still afternoon. The effect is strongest when rooms are one deep and have openings on both faces.',
      },
      { type: 'h2', text: 'Shade and planting' },
      {
        type: 'p',
        text: 'The proportions matter. A courtyard that is narrow and tall stays shaded for most of the day; a wide one collects heat. Planting changes the balance again: a single tree can shade the ground, cool the air through its leaves and give the rooms around it something to look at.',
      },
      { type: 'h2', text: 'Privacy without walls' },
      {
        type: 'p',
        text: 'In a dense city, the courtyard also solves a social problem. Rooms can open fully to the light and the garden without opening to the street or the neighbours. For many households, that inward-looking calm is the main reason to build around a courtyard at all.',
      },
    ],
  },
  {
    slug: 'joinery-as-architecture',
    title: 'Joinery as Architecture',
    excerpt: 'Built-in timber work is often treated as furniture. We think of it as part of the building, and plan it that way.',
    category: 'Craft',
    date: '2026-11-12',
    cover: photo('journal-joinery', 'Close-up of a carved timber joint where one piece of wood sits into another.'),
    coverCaption: 'Timber joint, close up',
    body: [
      {
        type: 'p',
        text: 'Joinery is usually the last thing to be designed and the first thing to be cut when a budget tightens. We try to reverse that order, because well-planned joinery changes how a room works more than almost any other element.',
      },
      { type: 'h2', text: 'Walls that hold things' },
      {
        type: 'p',
        text: 'A wall of cupboards can take the place of a partition, hold everything a room needs and still read as a calm surface. When joinery is drawn at the same time as the plan, doors, windows and joinery can line up with each other, and the room feels deliberate rather than furnished.',
      },
      { type: 'h2', text: 'Details at hand height' },
      {
        type: 'p',
        text: 'People touch joinery every day: handles, edges, the front of a drawer. Those are the places where materials and craft matter most. A rounded edge, a recessed pull cut into solid timber or a drawer that closes with a soft, even weight make a room feel cared for long after the novelty of a finish has worn off.',
      },
      {
        type: 'p',
        text: 'Solid timber also allows for repair. A scratched panel can be sanded and re-oiled; a veneered or lacquered one usually has to be replaced. Over the life of a home, that difference adds up.',
      },
    ],
  },
]

export const featuredArticle = articles.find((a) => a.featured) ?? articles[0]!

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug)
}

/** Most recent first. */
export const articlesByDate = [...articles].sort((a, b) => b.date.localeCompare(a.date))

/** Two other articles, most recent first. */
export function relatedArticles(slug: string, count = 2) {
  return articlesByDate.filter((a) => a.slug !== slug).slice(0, count)
}
