import Image from 'next/image'
import type { ReactNode } from 'react'
import type { Img } from '@/data/types'
import { cn } from '@/lib/cn'
import { Credit } from './Credit'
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
  /** Caption text after the label, e.g. "Serene Residence · Living room" */
  caption?: ReactNode
  /** Above-the-fold image: loads eagerly at high priority and opens with the CSS intro reveal. */
  eager?: boolean
  /** Below-the-fold image: opens with the scroll-triggered clip reveal. */
  reveal?: boolean
  className?: string
  /** Sizing overrides for the frame, e.g. capping a tall hero frame to the viewport height (the photo crops to fit). */
  frameClassName?: string
}

/**
 * The site's identity motif: a photograph set like a monograph plate, with a hairline caption that
 * carries its label, title and photo credit. Hover zoom applies when a parent link has `group/card`.
 */
export function Plate({
  image,
  ratio,
  sizes,
  label,
  caption,
  eager = false,
  reveal = false,
  className,
  frameClassName,
}: PlateProps) {
  const photo = image ? (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      className="object-cover transition-transform duration-700 ease-editorial group-hover/card:scale-[1.03] group-focus-visible/card:scale-[1.03]"
    />
  ) : (
    // Sand frame with Charcoal text (7.4:1) regardless of the section ground.
    <span className="absolute inset-0 grid place-items-center text-meta text-charcoal">Photograph pending</span>
  )

  return (
    <figure className={className}>
      <div
        // w-full keeps the width fixed when frameClassName caps the height, so the photo crops instead of narrowing.
        className={cn('relative w-full overflow-hidden bg-sand', ratioClass[ratio], eager && 'animate-clip-up', frameClassName)}
        style={image ? { backgroundColor: image.color } : undefined}
      >
        {reveal && !eager ? <ImageReveal>{photo}</ImageReveal> : photo}
      </div>

      {label || caption || image ? (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-meta text-ink-muted">
          <span>
            {label ? <span className="mr-2 tracking-[0.06em] text-ink uppercase">{label}</span> : null}
            {caption}
          </span>
          {image ? <Credit credit={image.credit} /> : null}
        </figcaption>
      ) : null}
    </figure>
  )
}
