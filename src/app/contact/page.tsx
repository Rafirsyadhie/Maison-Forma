import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/ContactForm'
import { PageIntro } from '@/components/layout/PageIntro'
import { Plate } from '@/components/ui/Plate'
import { photo } from '@/data/photos'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tell Maison Forma about the space you have in mind.',
}

export default function ContactPage() {
  const details = [
    { label: 'Email', value: site.email, note: 'Illustrative address on a reserved test domain' },
    { label: 'Studio', value: site.location, note: 'Conceptual studio location' },
    { label: 'Social', value: site.social.join(' · '), note: 'Sample names, no live accounts' },
  ]

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Tell us about your space."
        lead="Where it is, what it needs to do and when you hope to begin. A few sentences are enough to start."
      />

      <section aria-label="Contact details and inquiry form" className="px-page pb-section">
        <div className="grid-editorial gap-y-14 border-t border-rule pt-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <dl className="grid gap-y-7 md:grid-cols-3 md:gap-x-[var(--gutter)] lg:grid-cols-1">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="text-meta tracking-[0.06em] text-ink-muted uppercase">{d.label}</dt>
                  <dd className="mt-2 text-body break-words">{d.value}</dd>
                  <dd className="mt-1 text-meta text-ink-muted">{d.note}</dd>
                </div>
              ))}
            </dl>
            <Plate
              reveal
              image={photo('contact', 'White-walled building with a single small window and a tree casting soft shadows.')}
              ratio="4/5"
              sizes="(width >= 64rem) 30vw, 100vw"
              caption="Jakarta, conceptual studio"
              className="mt-12 hidden lg:block"
            />
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
