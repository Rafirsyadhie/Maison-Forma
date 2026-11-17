import type { Metadata } from 'next'
import { PendingPage } from '@/components/layout/PendingPage'

export const metadata: Metadata = { title: 'About' }

export default function Page() {
  return <PendingPage title="About" />
}
