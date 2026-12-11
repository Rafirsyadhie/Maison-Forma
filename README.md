# Maison Forma

> [!TIP]
> **Live site: [maisonforma.vercel.app](https://maisonforma.vercel.app/)**

A company-profile website for **Maison Forma**, a boutique architecture and interior design studio in Jakarta. The studio is **fictional**: it was created as a design and front-end portfolio piece. Its projects, articles, contact details and social accounts are illustrative, and the site says so in the footer, on every project and on every article.

Warm architectural editorial direction: photography first, a monograph-style "plate" caption on every image, Cormorant Garamond with DM Sans, and a Limestone / Charcoal palette.

## Stack

- Next.js 16 (App Router, Turbopack, typed routes), React 19.3, TypeScript 5.9
- Tailwind CSS 4 (CSS-first `@theme` tokens in `src/styles/globals.css`)
- Motion 14 (`motion/react`, loaded through `LazyMotion`) and React `ViewTransition` for page transitions
- Lucide icons, `next/font` (self-hosted Google fonts)
- Static data in TypeScript. No database, CMS, authentication or backend.

Every route is statically generated (22 outputs including `robots.txt` and `sitemap.xml`).

## Getting started

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run lint` | ESLint (flat config with `eslint-config-next`) |

## Project structure

```
src/
  app/                 routes: home, about, services, projects, projects/[slug],
                       journal, journal/[slug], contact, not-found, template (page
                       transitions), robots.ts, sitemap.ts, icon.svg
  components/
    layout/            Header (with mobile menu), Footer, PageIntro, CtaBand
    sections/          the homepage sections
    projects/          ProjectCard, ProjectFilter, ProjectPager, gallery-recipe
    journal/           ArticleCard, ArticleBody
    contact/           ContactForm (demonstration only)
    ui/                Plate (photo + caption), Button, TextLink, Reveal, Parallax, MetaRow, Credit
  data/                site.ts, projects.ts, services.ts, articles.ts, photos.ts,
                       photo-library.json, types.ts
  lib/                 content helpers, Unsplash image loader, motion constants, env
  styles/globals.css   design tokens and global styles
scripts/unsplash.mjs   dev-only photo curation through the Unsplash API
docs/plan.md           design direction, decisions and build log
```

## Editing content

All copy lives in `src/data/`:

| File | Holds |
| --- | --- |
| `site.ts` | Studio name, statement, disclosure, location, illustrative email, sample social names, navigation |
| `projects.ts` | Six conceptual projects: summary, overview, concept, materials, gallery |
| `services.ts` | Four services (scope, deliverables) and the four approach stages |
| `articles.ts` | Five illustrative journal articles; reading time is computed from the word count |

Keep the honesty rules when adding content: no invented clients, testimonials, statistics, awards or team members, and label new projects with `status: 'Conceptual project'` (the type requires it).

## Photography

Photos come from **Unsplash** through the official API and are **hotlinked** from `images.unsplash.com`, as the [Unsplash API guidelines](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines) require. Each image shows "Photo: Name / Unsplash" with links to the photographer and Unsplash (with `utm_source=maison_forma&utm_medium=referral`). Photos illustrate the concepts; they do not show built work.

`next/image` uses a custom loader (`src/lib/unsplash-loader.ts`), so resizing and AVIF/WebP delivery happen on Unsplash's CDN. A light shared grade (`saturate(0.86) sepia(0.06)` on every plate) keeps photos from different photographers consistent.

To add or replace a photo:

1. Put an Unsplash **Access Key** in `.env.local` (see `.env.example`). Demo apps get 50 requests per hour.
2. Search, review the contact sheet in `.evidence/unsplash/`, then pick:

   ```sh
   node --env-file=.env.local scripts/unsplash.mjs search "warm minimalist living room" portrait
   node --env-file=.env.local scripts/unsplash.mjs user <photographer>
   node --env-file=.env.local scripts/unsplash.mjs pick <libraryKey> <photoId>
   ```

   `pick` records the photo in `src/data/photo-library.json` and triggers Unsplash's download tracking.
3. Use it with `photo('<libraryKey>', 'Alt text describing this placement')`. Keys are typed, so a missing photo fails the build.

Unsplash+ (paid) photos are filtered out automatically.

## Environment variables

None are required to build or run the site.

| Variable | Where | Purpose |
| --- | --- | --- |
| `UNSPLASH_ACCESS_KEY` | `.env.local` only | Dev-only, for `scripts/unsplash.mjs`. Never needed in production. |
| `NEXT_PUBLIC_SITE_URL` | deployment | Absolute site URL for Open Graph image URLs and the sitemap. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | deployment | Set to `true` to allow search indexing. Default is `noindex` and `robots.txt` disallows everything, because the studio is fictional. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | deployment | Optional real inbox. When set, the demonstration contact form offers an "open in your email app" fallback after validation. |

`.env.local` is gitignored; `.env.example` lists the variables without values.

## Deploying to Vercel

Not deployed yet. When you're ready:

1. Sign in at [vercel.com](https://vercel.com) and choose **Add New > Project**.
2. Import the GitHub repository `Maison-Forma`. Vercel detects Next.js; keep the default build command (`next build`) and output settings.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with the production URL (for example `https://maison-forma.vercel.app`). Add `NEXT_PUBLIC_ALLOW_INDEXING` or `NEXT_PUBLIC_CONTACT_EMAIL` only if you want them. Do **not** add `UNSPLASH_ACCESS_KEY`.
4. Deploy. Each push to `main` then deploys automatically, and pull requests get preview URLs.
5. After the first deploy, set `NEXT_PUBLIC_SITE_URL` to the final domain if it changed, and redeploy so share images use absolute URLs.

The site uses Unsplash's CDN for images, so it does not consume Vercel image-optimisation quota.

## Quality checks

Measured on 2026-11-17 against a local production build in headless Microsoft Edge (lab conditions; production numbers will differ):

- **Accessibility:** axe-core 4.14 (WCAG 2.2 A/AA and best practice) on 18 routes at 1440, 1024, 768 and 390 px: 0 violations. Keyboard navigation, visible focus, skip link, reduced motion and a no-JavaScript fallback were checked in the browser.
- **Lighthouse:** mobile performance 92 to 94, desktop 99 to 100; accessibility 100; best practices 100; CLS 0. SEO scores 63 only because of the intentional `noindex`.
- **Function:** every internal link, the project filter (including `?category=` deep links), the mobile menu and the contact form's invalid, corrected and success states.

## Credits and licences

- Photography: individual photographers on [Unsplash](https://unsplash.com), credited on each image, under the Unsplash License.
- Fonts: Cormorant Garamond and DM Sans, SIL Open Font License, self-hosted through `next/font`. The favicon is the Cormorant "M".
- Icons: [Lucide](https://lucide.dev), ISC License.
- `.agents/skills/` contains the `ui-taste` and `ios-design` agent skills by Uizze (Apache-2.0, see their `LICENSE` and `NOTICE`), used as design guidance while building.

## Known limitations

- The contact form is a demonstration and sends nothing.
- On a phone over a slow connection, the largest contentful paint is the hero photograph downloading from the CDN (about 3.1 to 3.3 s in Lighthouse's simulated slow 4G).
- Opening a filtered projects link (`/projects?category=...`) briefly shows all projects before the filter applies after hydration.
- Page transitions need a browser with View Transitions support (current Chromium, Safari and Firefox); other browsers navigate without the animation.
