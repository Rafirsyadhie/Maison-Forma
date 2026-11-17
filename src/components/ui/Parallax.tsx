'use client'

import { m, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'

// Content is oversized by 16% so the moving image never shows an edge.
// data-reveal lets the reduced-motion rule in globals.css cancel the transform.
export function Parallax({ children, strength = 6 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

  return (
    <div ref={ref} className="absolute inset-0">
      <m.div data-reveal className="absolute inset-x-0 -inset-y-[8%]" style={{ y }}>
        {children}
      </m.div>
    </div>
  )
}
