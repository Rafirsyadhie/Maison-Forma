import type { Route } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Img } from '@/data/types'
import { cn } from '@/lib/cn'
import { Credit } from './Credit'
import { Parallax } from './Parallax'
import { ImageReveal } from './Reveal'

export type Ratio = '4/5' | '3/4' | '16/9' | '3/2' | '1/1'

// Literal class names so Tailwind can see them.
const ratioClass: Record<Ratio, string> = {
  '4/5': 'aspect-[4/5]',
  '3/4': 'aspect-[3/4]',
  '16/9': 'aspect-[16/9]',
  '3/2': 'aspect-[3/2]',
  '1/1': 'aspect-square',
}

type PlateProps = {
  /** Omit only while photography is still being sourced: the frame then says so instead of faking an image. */
  image?: Img
  ratio: Ratio
  /** Rendered width hint for responsive srcset, e.g. "(width >= 64rem) 58vw, 100vw" */
  sizes: string
  /** Monograph plate label, e.g. "Plate 03" */
  label?: string
  /** Caption content after the label: plain text, or a title and metadata for linked cards. */
  caption?: ReactNode
  /**
   * Makes the photograph a link. The caption should then contain a text link to the same page:
   * the image link is skipped by keyboard and screen readers so the destination is announced once.
   */
  href?: Route
  /** Above-the-fold image: loads eagerly at high priority and opens with the CSS intro reveal. */
  eager?: boolean
  /** Below-the-fold image: opens with the scroll-triggered clip reveal. */
  reveal?: boolean
  /** Restrained scroll parallax inside the frame (one placement on the site: the contact CTA). */
  parallax?: boolean
  className?: string
  /** Sizing overrides for the frame, e.g. capping a tall hero frame to the viewport height (the photo crops to fit). */
  frameClassName?: string
}

/**
 * The site's identity motif: a photograph set like a monograph plate, with a hairline caption that
 * carries its label, title and photo credit. Linked plates zoom slightly on hover and keyboard focus.
 */
export function Plate({
  image,
  ratio,
  sizes,
  label,
  caption,
  href,
  eager = false,
  reveal = false,
  parallax = false,
  className,
  frameClassName,
}: PlateProps) {
  let photo: ReactNode = image ? (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      className="object-cover transition-[scale] duration-[350ms] ease-editorial group-hover/card:scale-[1.03] group-focus-within/card:scale-[1.03]"
    />
  ) : (
    // Sand frame with Charcoal text (7.4:1) regardless of the section ground.
    <span className="absolute inset-0 grid place-items-center text-meta text-charcoal">Photograph pending</span>
  )

  if (parallax && image) photo = <Parallax>{photo}</Parallax>
  if (reveal && !eager) photo = <ImageReveal>{photo}</ImageReveal>

  const frameClass = cn('relative block w-full overflow-hidden bg-sand', ratioClass[ratio], eager && 'animate-clip-up', frameClassName)
  const frameStyle = image ? { backgroundColor: image.color } : undefined

  return (
    <figure className={cn(href && 'group/card', className)}>
      {href ? (
        <Link href={href} tabIndex={-1} aria-hidden="true" className={frameClass} style={frameStyle}>
          {photo}
        </Link>
      ) : (
        <div className={frameClass} style={frameStyle}>
          {photo}
        </div>
      )}

      {label || caption || image ? (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-meta text-ink-muted">
          <div>
            {label ? <span className="mr-2 tracking-[0.06em] text-ink uppercase">{label}</span> : null}
            {caption}
          </div>
          {image ? <Credit credit={image.credit} /> : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
