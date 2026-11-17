import { ViewTransition, type ReactNode } from 'react'

/**
 * A template remounts on every route change, so its ViewTransition gets a real exit (old page) and
 * enter (new page). The "page" class is styled in globals.css as a short crossfade. Search-param
 * updates on the same route don't remount it, and default="none" keeps other updates still.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  )
}
