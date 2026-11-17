import type { Ratio } from '@/components/ui/Plate'

/**
 * The asymmetric project gallery, repeating every four plates: wide lead, tall plate dropped below
 * its neighbour, square, offset landscape. Shared by the homepage Selected Works and /projects.
 */
export const galleryRecipe: { ratio: Ratio; className: string; sizes: string }[] = [
  { ratio: '16/9', className: 'col-span-4 md:col-span-8 lg:col-span-8', sizes: '(width >= 90rem) 870px, (width >= 64rem) 62vw, 100vw' },
  {
    ratio: '4/5',
    className: 'col-span-4 md:col-span-4 md:col-start-5 lg:col-span-4 lg:col-start-9 lg:mt-40',
    sizes: '(width >= 90rem) 430px, (width >= 64rem) 30vw, (width >= 48rem) 50vw, 100vw',
  },
  {
    ratio: '1/1',
    className: 'col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-2',
    sizes: '(width >= 90rem) 540px, (width >= 64rem) 38vw, (width >= 48rem) 50vw, 100vw',
  },
  {
    ratio: '3/2',
    className: 'col-span-4 md:col-span-6 md:col-start-3 lg:col-span-6 lg:col-start-7 lg:mt-32',
    sizes: '(width >= 90rem) 650px, (width >= 64rem) 46vw, (width >= 48rem) 75vw, 100vw',
  },
]

export const recipeSlot = (i: number) => galleryRecipe[i % galleryRecipe.length]!
