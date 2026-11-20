import type { Route } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Img } from '@/data/types'
import { cn } from '@/lib/cn'
import { LightboxTrigger } from '@/components/projects/Lightbox'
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
  image: Img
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
  /** Caption without the plate label and with more space above it, so captions line up across a row. */
  stackedCaption?: boolean
  /** Position of this photograph in the surrounding LightboxProvider's set; makes the photo open the viewer. */
  zoomIndex?: number
}

/**
 * The site's identity motif: a photograph set like a monograph plate, with a hairline caption that
 * carries its label and title. Linked plates zoom slightly on hover and keyboard focus.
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
  stackedCaption = false,
  zoomIndex,
}: PlateProps) {
  let photo: ReactNode = (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      // A light, shared warm-neutral grade so photos from different photographers read as one set.
      className="object-cover [filter:saturate(0.86)_sepia(0.06)] transition-[scale] duration-[350ms] ease-editorial group-hover/card:scale-[1.03] group-focus-within/card:scale-[1.03]"
    />
  )

  if (parallax) photo = <Parallax>{photo}</Parallax>
  if (reveal && !eager) photo = <ImageReveal>{photo}</ImageReveal>

  // The photo's dominant colour fills the frame while it loads.
  const frameClass = cn('relative block w-full overflow-hidden', ratioClass[ratio], eager && 'animate-clip-up', frameClassName)
  const frameStyle = { backgroundColor: image.color }

  return (
    <figure className={cn(href && 'group/card', className)}>
      <div className="group/photo relative">
        {href ? (
          <Link href={href} tabIndex={-1} aria-hidden="true" className={frameClass} style={frameStyle}>
            {photo}
          </Link>
        ) : (
          <div className={frameClass} style={frameStyle}>
            {photo}
          </div>
        )}
        {zoomIndex !== undefined && !href ? <LightboxTrigger index={zoomIndex} /> : null}
        {/* Unsplash credit, kept quiet: it surfaces on hover or keyboard focus, and stays faintly visible on touch screens. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/45 to-transparent px-3 pt-8 pb-2.5 text-[0.6875rem] leading-none tracking-[0.02em] text-white opacity-0 transition-opacity duration-300 group-hover/photo:opacity-100 group-focus-within/photo:opacity-100 [@media(hover:none)]:opacity-80">
          <span className="pointer-events-auto">
            <Credit credit={image.credit} />
          </span>
        </div>
      </div>

      {stackedCaption ? (
        caption ? <figcaption className="mt-5 text-meta text-ink-muted">{caption}</figcaption> : null
      ) : label || caption ? (
        <figcaption className="mt-3 text-meta text-ink-muted">
          {label ? <span className="mr-2 tracking-[0.06em] text-ink uppercase">{label}</span> : null}
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
