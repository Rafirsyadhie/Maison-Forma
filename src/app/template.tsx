import { ViewTransition, type ReactNode } from 'react'

// A template remounts per route, so this ViewTransition gets a real exit and enter (styled as .page).
// Search-param changes don't remount it, and default="none" keeps other updates still.
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  )
}
