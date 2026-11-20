'use client'

import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import Image from 'next/image'
import {
  createContext,
  use,
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { Credit } from '@/components/ui/Credit'
import type { Img } from '@/data/types'
import { cn } from '@/lib/cn'

export type LightboxItem = { image: Img; label: string; caption: string }

type LightboxContextValue = { items: LightboxItem[]; open: (index: number) => void }

const LightboxContext = createContext<LightboxContextValue | null>(null)

/** A swipe commits past this distance, or on a flick faster than this velocity (px/ms). */
const SWIPE_DISTANCE = 64
const SWIPE_VELOCITY = 0.45
/** A flick still has to travel this far, so a nudge never changes the photograph. */
const FLICK_DISTANCE = 24
/** Movement below this is a tap, not a drag. */
const DRAG_SLOP = 6
/** How far the incoming photograph travels as it fades in after a step. */
const STEP_OFFSET = 48

const VIEW_SIZES = '(width >= 48rem) calc(100vw - 10rem), 100vw'
const GRADE = '[filter:saturate(0.86)_sepia(0.06)]'

type Drag = { id: number; startX: number; lastX: number; lastT: number; vx: number }

const iconButton =
  'inline-flex size-11 shrink-0 items-center justify-center text-ink transition-colors duration-200 hover:text-ink-muted'

/**
 * Full-screen viewer for a page's photographs. Built on a modal <dialog>, so the browser handles the
 * focus trap, Escape and returning focus to the plate that opened it. Arrow keys step through the
 * set; on touch the photograph follows the finger and a swipe or flick moves to the next one.
 */
export function LightboxProvider({ items, children }: { items: LightboxItem[]; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const dragged = useRef(false)
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<-1 | 0 | 1>(0)
  // Counts openings: the viewer renders nothing until first opened, and each opening replays the entrance.
  const [session, setSession] = useState(0)

  const count = items.length
  const multiple = count > 1

  const open = useCallback((i: number) => {
    setIndex(i)
    setDirection(0)
    setSession((s) => s + 1)
    dialogRef.current?.showModal()
  }, [])

  const close = () => dialogRef.current?.close()

  const step = (by: -1 | 1) => {
    if (!multiple) return
    setDirection(by)
    setIndex((i) => (i + by + count) % count)
  }

  const setTrack = (dx: number, settle: boolean) => {
    const el = trackRef.current
    if (!el) return
    el.style.transition = settle ? 'translate 300ms var(--ease-editorial)' : 'none'
    el.style.translate = dx ? `${dx}px 0` : ''
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1)
    else if (e.key === 'ArrowLeft') step(-1)
    else return
    e.preventDefault()
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    drag.current = { id: e.pointerId, startX: e.clientX, lastX: e.clientX, lastT: e.timeStamp, vx: 0 }
    dragged.current = false
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.startX
    const dt = e.timeStamp - d.lastT
    if (dt > 0) d.vx = (e.clientX - d.lastX) / dt
    d.lastX = e.clientX
    d.lastT = e.timeStamp
    if (!dragged.current) {
      if (Math.abs(dx) < DRAG_SLOP) return
      // Capture only once it is a drag, so a plain tap still reaches the photo or the backdrop.
      dragged.current = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    // With a single photograph there is nowhere to go: resist instead of tracking 1:1.
    setTrack(multiple ? dx : dx * 0.25, false)
  }

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (!dragged.current) return
    const dx = e.clientX - d.startX
    // A flick released within 100ms of its last movement counts even when it was short.
    const flick = e.timeStamp - d.lastT < 100 && Math.abs(d.vx) > SWIPE_VELOCITY && Math.abs(dx) > FLICK_DISTANCE
    if (multiple && (Math.abs(dx) > SWIPE_DISTANCE || flick)) {
      setTrack(0, false)
      step((flick ? d.vx : dx) < 0 ? 1 : -1)
    } else {
      setTrack(0, true)
    }
  }

  const onPointerCancel = () => {
    drag.current = null
    setTrack(0, true)
  }

  // Tapping the space around the photograph closes the viewer; the end of a drag does not.
  const onStageClick = (e: MouseEvent<HTMLDivElement>) => {
    if (dragged.current) {
      dragged.current = false
      return
    }
    if (e.target === e.currentTarget || e.target === trackRef.current) close()
  }

  const item = items[index]
  const preload = multiple ? [...new Set([(index + 1) % count, (index - 1 + count) % count])].filter((i) => i !== index) : []

  const stepButtons = (className: string) => (
    <>
      <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className={cn(iconButton, className)}>
        <ChevronLeft aria-hidden="true" strokeWidth={1.25} className="size-6" />
      </button>
      <button type="button" onClick={() => step(1)} aria-label="Next photograph" className={cn(iconButton, className)}>
        <ChevronRight aria-hidden="true" strokeWidth={1.25} className="size-6" />
      </button>
    </>
  )

  return (
    <LightboxContext value={{ items, open }}>
      {children}
      <dialog
        ref={dialogRef}
        data-lightbox=""
        aria-label="Photograph viewer"
        onKeyDown={onKeyDown}
        onClose={() => setTrack(0, false)}
        className="lightbox ground-charcoal fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 p-0"
      >
        {session > 0 && item ? (
          <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto]">
            <div className="flex items-center justify-between px-page pt-2">
              <p aria-hidden="true" className="text-meta text-ink-muted tabular-nums">
                {index + 1} / {count}
              </p>
              <button type="button" onClick={close} autoFocus aria-label="Close viewer" className={cn(iconButton, '-mr-3')}>
                <X aria-hidden="true" strokeWidth={1.25} className="size-6" />
              </button>
            </div>

            <div
              onClick={onStageClick}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerCancel}
              className="relative min-h-0 touch-pinch-zoom px-page py-2 select-none md:px-20"
            >
              <div ref={trackRef} className="flex h-full w-full items-center justify-center">
                <Image
                  key={`${session}-${index}`}
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  sizes={VIEW_SIZES}
                  loading="eager"
                  draggable={false}
                  className={cn('h-auto max-h-full w-auto max-w-full animate-lightbox-in object-contain', GRADE)}
                  style={{ backgroundColor: item.image.color, '--lightbox-from': `${direction * STEP_OFFSET}px` } as CSSProperties}
                />
              </div>
              {preload.map((i) => (
                <Image
                  key={i}
                  src={items[i]!.image.src}
                  alt=""
                  aria-hidden="true"
                  width={items[i]!.image.width}
                  height={items[i]!.image.height}
                  sizes={VIEW_SIZES}
                  loading="eager"
                  className="pointer-events-none absolute top-0 left-0 size-px opacity-0"
                />
              ))}
              {multiple ? (
                <div className="pointer-events-none absolute inset-y-0 inset-x-4 hidden items-center justify-between md:flex [&>button]:pointer-events-auto">
                  {stepButtons('')}
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-2 px-page pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] md:flex-row md:items-end md:justify-between md:gap-8">
              <p aria-live="polite" className="max-w-[60ch] text-meta text-ink-muted">
                <span className="sr-only">
                  Photograph {index + 1} of {count}.{' '}
                </span>
                <span className="mr-2 tracking-[0.06em] text-ink uppercase">{item.label}</span>
                {item.caption}
              </p>
              <div className="flex items-center justify-between gap-4">
                <p className="text-meta text-ink-muted">
                  <Credit credit={item.image.credit} />
                </p>
                {multiple ? <div className="-mr-3 flex md:hidden">{stepButtons('')}</div> : null}
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </LightboxContext>
  )
}

/**
 * Invisible button laid over a plate's photograph that opens it in the viewer. Renders nothing
 * outside a LightboxProvider, so a Plate can take `zoomIndex` without depending on one.
 */
export function LightboxTrigger({ index }: { index: number }) {
  const ctx = use(LightboxContext)
  const item = ctx?.items[index]
  if (!ctx || !item) return null
  return (
    <button
      type="button"
      onClick={() => ctx.open(index)}
      aria-haspopup="dialog"
      aria-label={`View larger: ${item.caption}`}
      className="group/zoom absolute inset-0 cursor-zoom-in"
    >
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 inline-flex size-9 items-center justify-center bg-black/35 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover/photo:opacity-100 group-focus-visible/zoom:opacity-100 [@media(hover:none)]:opacity-80"
      >
        <Maximize2 strokeWidth={1.25} className="size-4" />
      </span>
    </button>
  )
}
