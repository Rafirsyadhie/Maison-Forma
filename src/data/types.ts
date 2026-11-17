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
