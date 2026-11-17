import Link from 'next/link'
import { nav, site } from '@/data/site'

export function Footer() {
  return (
    <footer className="ground-charcoal px-page pt-24 pb-10 md:pt-32">
      <p className="max-w-[13ch] font-display text-hero">{site.statement}</p>

      <div className="grid-editorial mt-20 gap-y-12 border-t border-rule pt-10 md:mt-28">
        <div className="col-span-4 md:col-span-4 lg:col-span-4">
          <p className="font-display text-[1.75rem] leading-none font-medium tracking-[-0.01em]">{site.name}</p>
          <p className="mt-5 max-w-[36ch] text-small text-ink-muted">{site.description}</p>
          <p className="mt-5 text-small">{site.location}</p>
        </div>

        <nav aria-labelledby="footer-pages" className="col-span-2 md:col-span-2 lg:col-span-2 lg:col-start-6">
          <h2 id="footer-pages" className="font-sans text-meta tracking-[0.06em] text-ink-muted uppercase">
            Pages
          </h2>
          <ul className="mt-2 text-small">
            <li>
              <Link href="/" className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline">
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-2 lg:col-span-3 lg:col-start-9">
          <h2 className="font-sans text-meta tracking-[0.06em] text-ink-muted uppercase">Contact</h2>
          {/* Shown as text, not mailto: the address sits on a reserved test domain and receives no mail. */}
          <p className="mt-4 text-small break-all">{site.email}</p>
          <p className="mt-1 text-meta text-ink-muted">Illustrative address</p>

          <h2 className="mt-8 font-sans text-meta tracking-[0.06em] text-ink-muted uppercase">Social</h2>
          <p className="mt-4 text-small">{site.social.join(' · ')}</p>
          <p className="mt-1 text-meta text-ink-muted">Sample names, no live accounts</p>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-rule pt-6 text-meta text-ink-muted">
        <p className="max-w-[70ch]">
          © 2026 {site.name}. {site.disclosure}
        </p>
        <p>Photography from Unsplash, credited on each image.</p>
      </div>
    </footer>
  )
}
