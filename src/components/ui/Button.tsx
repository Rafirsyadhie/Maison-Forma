import type { Route } from 'next'
import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

// Square corners everywhere (shape lock). The 48px minimum height clears the 44px tap target.
// Colours come from the section's semantic roles, so the same button works on every ground.
const buttonClass =
  'inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-7 text-small font-medium tracking-[0.01em] text-ground ' +
  // Colour changes use a plain ease over 300ms; the press scale answers within 150ms on a strong ease-out.
  '[transition:background-color_300ms_ease,color_300ms_ease,scale_150ms_var(--ease-editorial)] ' +
  'hover:bg-ink-muted active:scale-[0.98] disabled:opacity-45 disabled:active:scale-100'

type LinkButtonProps = { href: Route; className?: string; children: ReactNode }
type NativeButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

/** The site's one solid action style. Navigation renders as a link, actions as a native button. */
export function Button(props: LinkButtonProps | NativeButtonProps) {
  if (props.href !== undefined) {
    const { href, className, children } = props
    return (
      <Link href={href} className={cn(buttonClass, className)}>
        {children}
      </Link>
    )
  }

  const { className, type = 'button', ...rest } = props
  return <button type={type} className={cn(buttonClass, className)} {...rest} />
}
