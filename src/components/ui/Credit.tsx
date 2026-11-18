import type { Img } from '@/data/types'

const UNSPLASH_HOME = 'https://unsplash.com/'

/** Unsplash API guidelines: links back to Unsplash carry utm_source and utm_medium=referral. */
function withReferral(url: string) {
  const u = new URL(url)
  u.searchParams.set('utm_source', 'maison_forma')
  u.searchParams.set('utm_medium', 'referral')
  return u.toString()
}

const linkClass = 'underline decoration-current/40 underline-offset-2 transition-[text-decoration-color] duration-300 hover:decoration-current'

/** "Photo: Name / Unsplash", linking to the photographer's profile and to Unsplash, as the API guidelines require. */
export function Credit({ credit }: { credit: Img['credit'] }) {
  return (
    <span>
      Photo:{' '}
      <a href={withReferral(credit.profileUrl)} className={linkClass}>
        {credit.name}
      </a>{' '}
      /{' '}
      <a href={withReferral(UNSPLASH_HOME)} className={linkClass}>
        Unsplash
      </a>
    </span>
  )
}
