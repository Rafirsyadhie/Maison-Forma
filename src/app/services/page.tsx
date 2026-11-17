import type { Metadata } from 'next'
import { PendingPage } from '@/components/layout/PendingPage'

export const metadata: Metadata = { title: 'Services' }

export default function Page() {
  return <PendingPage title="Services" />
}
