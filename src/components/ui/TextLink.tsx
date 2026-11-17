import { ArrowRight } from 'lucide-react'
import type { Route } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Editorial CTA for moving to another page. The arrow marks page-to-page navigation, so it only
 * appears here, not on every control. The underline carries the Taupe accent and darkens on hover
 * while the arrow nudges forward.
 */
export function TextLink({ href, children, className }: { href: Route; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn('group/cta inline-flex min-h-11 items-center gap-3 text-small font-medium text-ink', className)}
    >
      <span className="underline decoration-taupe decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-300 group-hover/cta:decoration-ink">
        {children}
      </span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.25}
        className="size-4 transition-transform duration-300 ease-editorial group-hover/cta:translate-x-1"
      />
    </Link>
  )
}
