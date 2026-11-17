import { Approach } from '@/components/sections/Approach'
import { ContactCta } from '@/components/sections/ContactCta'
import { Expertise } from '@/components/sections/Expertise'
import { Hero } from '@/components/sections/Hero'
import { JournalPreview } from '@/components/sections/JournalPreview'
import { Philosophy } from '@/components/sections/Philosophy'
import { SelectedWorks } from '@/components/sections/SelectedWorks'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Philosophy />
      <SelectedWorks />
      <Expertise />
      <Approach />
      <JournalPreview />
      <ContactCta />
    </>
  )
}
