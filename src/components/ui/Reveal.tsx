'use client'

import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { duration, ease, inView } from '@/lib/motion'

/*
  Scroll reveals for content below the fold. Above-the-fold intro motion uses the CSS
  animate-* utilities instead, so it doesn't wait for hydration.
  Every animated element carries data-reveal: under prefers-reduced-motion, globals.css
  overrides Motion's inline styles and the content simply appears.
*/

const lineVariants = {
  hidden: { y: '105%' },
  shown: { y: '0%' },
}

/** Masked line reveal for headings. Each line slides up from behind its own clip. */
export function RevealLines({
  lines,
  as: Tag = 'h2',
  id,
  className,
  delay = 0,
  stagger = 0.08,
}: {
  lines: ReactNode[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  /** For aria-labelledby on the surrounding section */
  id?: string
  className?: string
  delay?: number
  stagger?: number
}) {
  return (
    <Tag id={id} className={className}>
      <m.span className="block" initial="hidden" whileInView="shown" viewport={inView}>
        {lines.map((line, i) => (
          // The bottom padding keeps descenders from being cut off by the clip.
          <span key={i} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
            <m.span
              data-reveal
              className="block"
              variants={lineVariants}
              transition={{ duration: duration.text, ease, delay: delay + i * stagger }}
            >
              {line}
              {/* Keeps a space between lines in the accessible name. */}
              {i < lines.length - 1 ? ' ' : null}
            </m.span>
          </span>
        ))}
      </m.span>
    </Tag>
  )
}

/** Short rise-and-fade for supporting content. */
export function FadeIn({
  children,
  className,
  delay = 0,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'p' | 'li' | 'section' | 'article'
}) {
  const Component = m[as]
  return (
    <Component
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: duration.reveal, ease, delay }}
    >
      {children}
    </Component>
  )
}

/** A hairline that draws from left to right when it enters the view (the Approach timeline). */
export function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <m.span
      data-reveal
      aria-hidden="true"
      className={cn('block h-px origin-left', className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={inView}
      transition={{ duration: 1.4, ease, delay }}
    />
  )
}

/** Clip-path reveal for a photograph: the frame opens upward while the image settles from a slight zoom. */
export function ImageReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div
      data-reveal
      className={cn('absolute inset-0', className)}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={inView}
      transition={{ duration: duration.image, ease, delay }}
    >
      <m.div
        data-reveal
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={inView}
        transition={{ duration: duration.image + 0.25, ease, delay }}
      >
        {children}
      </m.div>
    </m.div>
  )
}
