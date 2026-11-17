'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { nav, site } from '@/data/site'
import { cn } from '@/lib/cn'
import { useScrolled } from '@/lib/hooks'

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

/**
 * Sticky header. At the top it sits on the page ground with no edge; once scrolled it gains a solid
 * ground and a hairline. Below 768px the links move into a full-screen menu built on the native
 * <dialog> element, which provides the focus trap, Escape to close and an inert page behind it.
 */
export function Header() {
  const pathname = usePathname()
  const scrolled = useScrolled(16)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const openMenu = () => {
    dialogRef.current?.showModal()
    setOpen(true)
  }
  const closeMenu = () => dialogRef.current?.close()

  // Lock page scroll while the menu is open; the dialog's own close event resets state (Escape included).
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onClose = () => setOpen(false)
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])

  // Close the menu if the viewport grows past the mobile breakpoint while it is open.
  useEffect(() => {
    const mql = window.matchMedia('(width >= 48rem)')
    const onChange = () => mql.matches && dialogRef.current?.close()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return (
    <header
      // Named so route transitions leave it in place (see ::view-transition-group(site-header)).
      style={{ viewTransitionName: 'site-header' }}
      className={cn(
        'sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300',
        scrolled ? 'border-rule bg-limestone' : 'border-transparent bg-transparent',
      )}
    >
      <div className="px-page flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="inline-flex min-h-11 items-center font-display text-[1.625rem] leading-none font-medium tracking-[-0.01em]">
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex min-h-11 min-w-11 items-center justify-center text-nav tracking-[0.01em]',
                      // Active page: a Charcoal underline (state). Hover: a Taupe underline (decorative).
                      "after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:transition-[scale,background-color] after:duration-300 after:content-['']",
                      active ? 'after:scale-x-100 after:bg-ink' : 'after:scale-x-0 after:bg-taupe hover:after:scale-x-100',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-3 inline-flex min-h-11 items-center gap-2 px-3 text-nav md:hidden"
        >
          Menu
          <Menu aria-hidden="true" strokeWidth={1.25} className="size-5" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu"
        className="ground-limestone m-0 h-dvh max-h-none w-full max-w-none p-0 open:animate-menu-in backdrop:bg-charcoal/40"
      >
        <div className="px-page flex h-full flex-col">
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              onClick={closeMenu}
              className="inline-flex min-h-11 items-center font-display text-[1.625rem] leading-none font-medium tracking-[-0.01em]"
            >
              {site.name}
            </Link>
            <button type="button" onClick={closeMenu} className="-mr-3 inline-flex min-h-11 items-center gap-2 px-3 text-nav">
              Close
              <X aria-hidden="true" strokeWidth={1.25} className="size-5" />
            </button>
          </div>

          <nav aria-label="Main" className="mt-10 border-t border-rule">
            <ul>
              {nav.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href} className="border-b border-rule">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-16 items-center justify-between font-display text-title',
                        active && 'underline decoration-1 underline-offset-8',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mt-auto pb-8 text-meta text-ink-muted">
            <p>{site.location}</p>
            <p className="mt-1">{site.disclosure}</p>
          </div>
        </div>
      </dialog>
    </header>
  )
}
