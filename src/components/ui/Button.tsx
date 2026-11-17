import type { Route } from 'next'
import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'solid' | 'outline'

// Square corners everywhere (shape lock). The 48px minimum height clears the 44px tap target.
const base =
  'inline-flex min-h-12 items-center justify-center gap-3 px-7 text-small font-medium tracking-[0.01em] ' +
  // Colour changes use a plain ease over 300ms; the press scale answers within 150ms on a strong ease-out.
  '[transition:background-color_300ms_ease,color_300ms_ease,border-color_300ms_ease,scale_150ms_var(--ease-editorial)] ' +
  'active:scale-[0.98] disabled:opacity-45 disabled:active:scale-100'

// Colors come from the section's semantic roles, so the same button works on every ground.
const variants: Record<Variant, string> = {
  solid: 'bg-ink text-ground hover:bg-ink-muted',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-ground',
}

type LinkButtonProps = {
  href: Route
  variant?: Variant
  className?: string
  children: ReactNode
}

type NativeButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: undefined
  variant?: Variant
}

/** Navigation renders as a link, actions as a native button. */
export function Button(props: LinkButtonProps | NativeButtonProps) {
  if (props.href !== undefined) {
    const { href, variant = 'solid', className, children } = props
    return (
      <Link href={href} className={cn(base, variants[variant], className)}>
        {children}
      </Link>
    )
  }

  const { variant = 'solid', className, type = 'button', ...rest } = props
  return <button type={type} className={cn(base, variants[variant], className)} {...rest} />
}
