# Maison Forma: Phase 0 audit and implementation plan

Prepared 2026-11-17. Status: Phases 0 to 6 complete (deployment not started). The build log is near the end of this file.

## 1. Decisions already made (2026-11-17)

| Topic | Decision |
|---|---|
| antislop mode | **DURING.** Rules apply while planning and building. Each phase checkpoint ends with its PASS/FAIL Delivery Gate. |
| Photography | **Unsplash via the official API (route A, chosen 2026-11-17).** Served hotlinked from `images.unsplash.com`, as the API guidelines require. Every photo is credited (photographer + Unsplash, with profile links). Every project labeled "Conceptual project". No recognizable landmark buildings or famous projects, so no real firm's work reads as Maison Forma's. |
| Copy vs antislop | **No em dashes anywhere** (R-02): stage labels read "01 Discover" with typographic spacing. **CTAs kept as written** ("Explore our work", "Discover the studio", "Explore the journal"): owner override of R-15, recorded because each names its destination. |

## 2. Project audit

**Working folder `Documents/VSCode/Web`** contains no application code. It holds only skill installs from 13:55 today:

- `.agents/skills/ui-taste`, `.agents/skills/ios-design` (Uizze, Apache-2.0, adapted from Impeccable)
- `.claude/skills/{ui-taste, ios-design}`: symlinks to the above
- `skills-lock.json`

Nothing exists to preserve: no `package.json`, `CLAUDE.md`, README or design docs.

**Git:** the folder sits inside a repo rooted at the home folder (`C:/Users/Rafi Irsyadhie`, one "first commit", the whole home directory untracked). The project should get its own repo (see section 11).

**Scaffolding constraint:** `create-next-app` refuses folders containing unknown files (`.agents`, `skills-lock.json`). Plan: write the handful of config files by hand. That is also cleaner, since it avoids the template's demo page, SVGs and Geist fonts.

**Toolchain:** Node 24.19.0, npm 11.17.0, Git 2.45.2, Python 3.11.0, Microsoft Edge (no Chrome). Not installed: pnpm, yarn, bun, Vercel CLI, Playwright.

## 3. Installed resource report

### Skills: selected

| Skill | Where it's used | What it contributes |
|---|---|---|
| `antislop` (core, v3.2.27) | All phases | Hard Gate rules (honesty, a11y, function), Purpose-Gate reasons, dials, the Delivery Gate report at every checkpoint |
| `antislop-ui` | Phases 1–4 | Layout and decoration checks, Core Web Vitals reference |
| `antislop-copywriting` | Phases 2–3 | All site copy beyond the brief's fixed lines (project write-ups, articles, service scopes) |
| `antislop-human` | Phases 1, 4, 5 | `contrast-check.py` for every token pairing (already run, see 4.3); focus, keyboard, form-state rules |
| `antislop-layoutmobile` | Phases 2–4 | Reflow, tap targets, mobile nav rules |
| `antislop-code` | Phase 5 | Comment hygiene pass |
| `ui-taste` (project-level) | Phases 1–6 | `new-work` + `research` + `craft` + `anti-slop-craft` + `image-assets` playbooks; `visual-evidence.json` receipts checked with its `verify-visual-evidence.mjs` |
| `ui-ux-pro-max` | Phases 1–5 | Targeted `--domain ux` and `--stack nextjs` lookups only |
| `code-review`, `simplify` (built-in) | Phase 5 | Correctness and cleanup review of the finished code |

### Skills: discovered, not used

| Skill | Why not |
|---|---|
| `ui-ux-pro-max --design-system` output | Ran it: it proposed Cinzel + Josefin Sans, black/gold, white ground, weight-900 display type. That conflicts with the brief's fixed palette and fonts, so it's rejected. |
| `ios-design` | Native iOS only |
| `ui-styling` (shadcn/Radix) | Adds a dependency tree and a stock component look for a site that needs about five controls |
| `design-system` | Token and slide generator. The brief already defines the tokens. |
| `design`, `brand`, `banner-design`, `slides` | Logo, CIP, banner and deck generation. The brief asks for a plain serif wordmark, and antislop R-23 forbids generating marks without confirmation. |
| `find-skills` | Could find a Next.js/Vercel skill, but installing needs approval and nothing is missing |
| `built-in-browser`, `chrome-browser`, `computer-use` | Their tools are not connected in this VS Code session |
| docs, docx, pdf, pptx, xlsx, deep-research, morning, etc. | Unrelated to the build |

### MCP servers

- **Locally configured:** none (`mcpServers` empty globally and for every project in `~/.claude.json`).
- **Connected through claude.ai:**
  - **Higgsfield** (image generation): balance is **0 credits, free plan**, so it's unusable without a top-up. That also blocks `ui-taste`'s image-first UI comps.
  - **Claude Docs**: not needed.
  - **claude-vscode `getDiagnostics`**: used for TypeScript diagnostics.
- **Not available:** Context7, Playwright MCP, any browser-automation MCP, Uizze MCP (`ui-taste`'s optional paid references).
- **Substitutes:**
  - Next 16 ships version-matched docs in `node_modules/next/dist/docs/`, plus nextjs.org via WebFetch (replaces Context7).
  - Headless Edge driven by `playwright-core`, installed in the session scratchpad (not the project) and run from PowerShell, a known quirk of this machine. Used for screenshots, click-throughs, console capture and reduced-motion emulation.
  - Lighthouse via `npx` against Edge in Phase 5. Scores are reported only if actually measured.

### Repositories inspected

Every `package.json` under `Documents/VSCode` was scanned. No editorial or architecture Next.js template exists locally.

| Repo | Verdict |
|---|---|
| `Portfolio/Portfolio 3 (good)` (React 19, Tailwind 4, motion 14, lucide; your code) | **Reuse:** `RevealLines` (masked line reveal), `FadeIn` (reduced-motion aware), `useScrolled`, `useFinePointer`, and the ease curve `[0.23, 1, 0.32, 1]`. Ported to Next with `"use client"`. |
| `Portfolio/Portfolio 2` (GSAP + Lenis) | **Not used.** Lenis is smooth-scroll hijacking, which the brief forbids. GSAP would duplicate motion. |
| `dwadventure/frontend` (Next 16, Tailwind 4) | Reference for a known-working Next 16 + Tailwind 4 config |
| `FidelPortal` (Next 15 canary, motion, lucide) | Older Next. Nothing editorial worth reusing. |

### Gaps affecting the build

1. **No image generation.** No `ui-taste` UI target comp, so visual checks compare against this plan's contract and no "1:1 match" will be claimed. (Per `ui-taste`: disclose, then build from the brief.)
2. **Unsplash access.** The permission classifier blocked a request to Unsplash's unofficial internal search endpoint. Photo acquisition needs one of the routes in section 8.
3. **No Vercel CLI.** Not needed: Vercel can import from a Git remote. Phase 6 only, and only with authorization.

## 4. Direction contract

**Design Read (antislop):** Reading this as: an editorial company profile for prospective residential, commercial and hospitality clients, in a warm architectural-monograph language, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

- **ENERGY 2:** premium restraint. Photography makes the first impression; type and color stay calm.
- **RHYTHM 3:** the brief demands asymmetric editorial compositions, so every section gets its own composition.
- **MOTION 2:** line reveals, clip-path image reveals, scroll fade-ups, one restrained parallax. No pinning, no choreography, no scroll hijack.

**Visual authority:** Create (new brand). Studio McGee is a warmth and photography-first reference only. Layout, assets and branding are not copied (R-30).

**Thesis:** a printed architecture monograph turned into a website. Photographs are set like plates, and type is the studio's voice. It avoids the default page of hero, three cards, a stats strip and testimonials.

### 4.1 Identity motif: plate captions

Every photograph sits on a hairline "plate" with a small caption line, for example `Plate 03 · Serene Residence · Living room` and a credit `Photo: Name / Unsplash`. This repeats on every page. It also carries the honesty labels ("Conceptual project", photo credits), so disclosure is part of the design rather than a disclaimer bolted on.

Supporting moves:
- Images break the grid on one side (the hero image bleeds to the right viewport edge).
- Stone hairline rules align to the 12-column grid.

### 4.2 Palette roles

| Token | Hex | Role |
|---|---|---|
| Limestone | #F3EFE8 | Default ground |
| Warm Ivory | #E7DFD2 | Alternate section ground |
| Deep Charcoal | #39352F | Text, primary button fill, footer ground, focus ring |
| Muted Brown | #756B5D | Metadata and secondary text, **on Limestone only** |
| Muted Brown Deep | #696054 | Derived in Phase 1 (Muted Brown at 90% brightness, same hue): metadata on Ivory, 4.67:1 |
| Sand | #D6C8B5 | Image-frame fills and placeholders; text on Charcoal |
| Stone | #B4A38D | Decorative hairlines; metadata on Charcoal |
| Taupe | #998875 | The single accent: the CTA underline and other decorative moments. Never text, and never a state indicator: at 2.99:1 it misses the 3:1 non-text minimum, so active and selected states use Charcoal. |

In code, components use semantic roles (`ground`, `ink`, `ink-muted`, `rule`) that the `ground-limestone`, `ground-ivory` and `ground-charcoal` utilities switch per section. That puts Muted Brown Deep on Ivory automatically.

All neutrals are warm (one grey family). Light theme only (R-21 reason: the owner's palette fixes Limestone as the ground, and the warm photo grading is chosen for it). Charcoal appears as section grounds, not as a mode.

### 4.3 Contrast results (measured with `antislop-human/contrast-check.py`)

| Text on ground | Ratio | Result |
|---|---|---|
| Charcoal on Limestone / Ivory | 10.63 / 9.21 | Pass |
| Muted Brown on Limestone | 4.56 | Pass, barely |
| **Muted Brown on Ivory** | **3.95** | **Fails normal text** |
| Taupe on Limestone | 2.99 | Fails (not used for text) |
| Stone on Limestone | 2.14 | Fails (not used for text) |
| Limestone / Sand / Stone on Charcoal | 10.63 / 7.42 / 4.97 | Pass |

**Rule this creates:** secondary text on Ivory sections needs a darker step of Muted Brown, the same hue, derived and measured in Phase 1 to reach at least 4.5:1. Form-input borders use Muted Brown (4.56:1), because Stone and Taupe fail the 3:1 non-text minimum.

### 4.4 Type

- **Families:** Cormorant Garamond (400, 500, italic 400) for display; DM Sans for body and interface. Self-hosted via `next/font`.
- **Emphasis** stays within a family: Cormorant italic, never a sans word inside a serif heading.
- **Sizes:**
  - Hero headline: 44–52px mobile to **80px max** desktop. That sits inside the brief's 72–88px range and respects your earlier preference to cap heroes around 5rem.
  - Section headings: up to 60px.
  - Body: 16–17px.
  - Navigation: 13px, sentence case.
  - Metadata: 11–12px with tabular numerals.
- **Uppercase:** only the "Plate" caption label, with +0.06em tracking. The reason is that it mimics a monograph caption register (R-06).
- Cormorant is never set below 24px.

### 4.5 Shape, depth and icons

- **Shape lock:** radius 0 everywhere (images, buttons, inputs). Architectural, crisp, no exceptions.
- **No shadows.** Depth comes from image layering and hairlines.
- **Lucide:** the brief requires it, so it's used only where a glyph does a job: menu, close, arrow on page-to-page CTAs, prev/next, form-state check and alert. Stroke 1.25 to match the hairline type.
- **Arrows:** only on CTAs that navigate to another page (R-08 purpose). Hover nudges the arrow, as the brief asks.

### 4.6 Motion

| Interaction | Timing |
|---|---|
| Text line reveal | 700ms |
| Image clip-path reveal | 950ms |
| Scroll fade-up | 600ms |
| Hover | 300ms |
| Page cross-fade | 400ms |

- Ease `[0.23, 1, 0.32, 1]` throughout.
- Image hover scale 1.03.
- **Page transitions:** React View Transitions, which work in the App Router without configuration since Next 16.3 (to verify in Phase 4). This avoids wrapping every page in a client `AnimatePresence`.
- **Parallax:** once, on the contact CTA image, `translateY` only.
- **Reduced motion:** everything collapses to short fades; parallax off.

### 4.7 Honesty system (R-17, R-18, R-24, R-36, R-38)

- **Footer disclosure:** "Maison Forma is a fictional studio created as a design portfolio piece. Projects, articles and contact details are illustrative."
- **Projects:** "Conceptual project" appears in captions and detail metadata. No clients, budgets, outcomes or awards.
- **Articles:** labeled "Illustrative article". Reading time is computed from the word count, not invented.
- **No** statistics, testimonials, team members, founding story or credentials anywhere.

## 5. Technical plan

- **Rendering:** every route is statically generated.
  - `projects/[slug]` and `journal/[slug]` use `generateStaticParams` with `dynamicParams = false`, so unknown slugs return the custom 404.
  - `params` is a Promise in Next 16 and gets awaited.
- **Styling:** Tailwind v4, CSS-first `@theme` in `src/styles/globals.css`. It holds the color tokens, font variables, the brief's spacing scale (8/16/24/40/64/96/128), fluid type via `clamp()`, and breakpoints at 768 / 1024 / 1440.
- **Grid:** 12 columns with 24px gutters and 60px margins at 1024px and up; 8 columns with 32px margins on tablet; 4 columns with 20px margins on mobile. Content max width 1320px.
- **Images:** hotlinked from `images.unsplash.com`, as the Unsplash API guidelines require ("All API uses must use the hotlinked image URLs returned by the API").
  - `next/image` with a custom loader that asks Unsplash's CDN for the exact width, quality and `auto=format` (AVIF/WebP). Resizing happens on Unsplash's CDN, not Vercel's image optimizer.
  - Each image's width, height and dominant color (from the API) are stored in the data files. Frames have fixed aspect ratios, so there's no layout shift; the dominant color is the loading placeholder.
  - `preconnect` to `images.unsplash.com`; hero preloaded with `fetchpriority="high"`, never lazy (R-40). Next 16's `priority`/`preload` API is to verify in Phase 1.
  - The brief's `public/images/` folders aren't used for photos. `public/` keeps only the favicon and other static files.
- **Client components, kept to the minimum:**
  - Header (scroll state)
  - Mobile nav overlay (dialog: focus trap, Escape closes, focus returns to the trigger, `aria-current` on the active page)
  - Reveal wrappers
  - Parallax
  - Project filter (client state mirrored to `?category=` so filtered views can be linked)
  - Contact form
- **Metadata:**
  - Per-page `metadata` / `generateMetadata` with Open Graph, using each project's hero photo as its OG image.
  - `metadataBase` from `NEXT_PUBLIC_SITE_URL`.
  - `sitemap.ts` and `robots.ts`.
- **Linting:** `next lint` was removed in Next 16. Use the ESLint CLI with flat config and `eslint-config-next`.

## 6. Component architecture

```
src/
  app/
    layout.tsx              fonts, skip link, Header, Footer, metadataBase
    page.tsx                Home: composes the home sections
    about/page.tsx
    services/page.tsx
    projects/page.tsx
    projects/[slug]/page.tsx
    journal/page.tsx
    journal/[slug]/page.tsx
    contact/page.tsx
    not-found.tsx  sitemap.ts  robots.ts  icon.tsx
  components/
    layout/    Header (client), MobileNav (client), Footer
    ui/        Button (solid / outline), TextLink (arrow CTA), Plate (image + caption motif),
               Credit, Reveal (RevealLines, FadeIn, ImageReveal), Parallax, MetaRow
               (page margins and the grid are CSS utilities: px-page / pl-page / pr-page,
               grid-editorial, py-section; no Container or Rule components needed)
    sections/  Hero, Philosophy, SelectedWorks, Expertise, Approach,
               JournalPreview, ContactCta
    projects/  ProjectGallery (asymmetric layout recipes), ProjectFilter (client),
               MaterialPalette, ProjectPager, RelatedProjects
    journal/   FeaturedStory, ArticleList, ArticleBody (typed blocks), RelatedArticles
    contact/   ContactForm (client), ContactDetails
  data/        types.ts, site.ts (nav, contact, disclosure), projects.ts,
               services.ts, approach.ts, articles.ts
  lib/         motion.ts (ease and duration constants), hooks.ts, reading-time.ts,
               unsplash-loader.ts (next/image loader)
  styles/      globals.css
scripts/
  unsplash.mjs   dev-only: search, record chosen photos, trigger download tracking
                 (reads UNSPLASH_ACCESS_KEY from .env.local; never shipped)
```

**Content types:**

- `Img`: `{ id, url, width, height, color, alt, credit: { name, profileUrl } }`. Values come from the API; `alt` is written by hand.
- `Project`: `{ slug, title, category, location, year, status: 'Conceptual', summary, overview, concept, materials[], hero, gallery[] }`
- `Article`: `{ slug, title, excerpt, category, date, cover, body: Block[] }`. Reading time is derived from `body`.
- `Service`: `{ slug, title, intro, description, scope[], deliverables[], image }`

## 7. Page compositions (summary)

- **Home:**
  - Hero: 5/7 split; the image bleeds right, about 4:5.
  - Philosophy: offset two columns, with a tall image breaking upward.
  - Selected works: four plates at different sizes and ratios (16:9 lead, 4:5 pair, 3:2 tail) on a staggered baseline.
  - Expertise: intro left; numbered list right with hairline dividers.
  - Approach: horizontal timeline on desktop, vertical on mobile.
  - Journal: one featured story and two smaller ones.
  - Contact CTA: full-bleed image with restrained parallax.
  - Footer: Charcoal ground, large serif statement.
- **About:** principles set as a long-form reading column alongside staggered plates.
- **Services:** four alternating chapters, each with intro, scope, deliverables and an image.
- **Projects:** intro, filter bar, asymmetric gallery.
- **Project detail:** full-bleed hero, metadata strip, overview and concept, material palette as square detail plates, gallery, related projects, prev/next.
- **Journal:** featured story plus list. Article pages use a calm reading column (about 68ch) with inline plates.
- **Contact:** editorial headline, details column, inquiry form.

## 8. Asset requirements

About **55 photographs**:

| Use | Count | Ratio |
|---|---|---|
| Home hero | 1 | 4:5 |
| Philosophy | 1 | 3:4 |
| Contact CTA | 1 | 16:9 |
| About | 3 | 4:5 / 1:1 |
| Services | 4 | 4:5 |
| Projects (6 × hero + 3 spaces + 2 material details) | 36 | 16:9, 4:5, 3:2, 1:1 |
| Journal (5 × cover + 1–2 inline) | about 9 | 4:5 |

**Selection rules:**
- Natural light, warm-neutral grading, consistent color temperature.
- No faces and no people as identity (R-23).
- No visible brand logos; no recognizable landmark or award-famous buildings.
- **Each project's images come from one photographer's shoot of one place**, so a project reads as a single building.

**Acquisition: route A, official Unsplash API (chosen 2026-11-17).**

1. You create a free Unsplash developer app and put its **Access Key** in `.env.local`. That file is gitignored, and the key is never pasted into chat or committed.
2. `scripts/unsplash.mjs` (dev-only) searches `api.unsplash.com`. I review the candidates visually against the selection rules and skip Unsplash+ (premium) photos, which need a paid license.
3. For each chosen photo, the script records its ID, URL, size, dominant color and photographer into the data files. It also calls `download_location` once, which the guidelines require when an app "does something similar to a download".
4. The live site never calls the API. It only shows the recorded `images.unsplash.com` URLs, so deployment needs no secret, and the demo-mode limit (50 requests per hour) is enough for curation.

**Attribution (guideline requirement):** every photo's plate caption reads "Photo: <Photographer> / Unsplash". It links to the photographer's profile and to Unsplash, both with `?utm_source=maison_forma&utm_medium=referral`. The plate-caption motif already reserves this space.

## 9. Dependencies

| Package | Version | Note |
|---|---|---|
| next | 16.4.6 | Turbopack default, React 19.2 features |
| react, react-dom | 19.3.1 | |
| typescript | **5.9.3 (pinned)** | npm `latest` is 7.0.2, the new native compiler. Next 16 requires 5.1 or later, but TS 7 isn't verified with Next's build-time type check. Revisit later. |
| tailwindcss, @tailwindcss/postcss | 4.3.5 | |
| motion | 14.14.0 | Current package name for Framer Motion (`import { motion } from "motion/react"`). `framer-motion` 14.14.0 is the same library. |
| lucide-react | 1.74.0 | Brief requirement, functional glyphs only |
| eslint, eslint-config-next | 9.39.5, 16.4.6 | Flat config. ESLint 10 left three bundled plugins (import, jsx-a11y, react) peer-invalid, so it was dropped back to 9. |
| @types/react, @types/react-dom, @types/node | latest | |

Deliberately not added: shadcn/Radix, GSAP, Lenis, clsx/tailwind-merge (a 3-line helper suffices), any CMS, form or email service. `playwright-core` goes in the scratchpad for testing, not into the project.

## 10. Phase plan and tools

| Phase | Work | Tools and checks |
|---|---|---|
| 1 Foundation | Own git repo, hand-scaffold Next 16, `@theme` tokens, fonts, grid/Container, Button, Plate, Reveal, MetaRow, Rule | `contrast-check.py` on every pairing (including the derived darker brown); Next bundled docs; tsc, eslint, `next build`; Edge screenshots of a temporary foundation page (removed before Phase 2) |
| 2 Homepage | Photo curation via the Unsplash API (needs your Access Key in `.env.local`), then the home sections in order | `ui-taste` craft and visual receipt at 1440×900, 768×1024, 390×844; antislop Delivery Gate |
| 3 Inner pages | About, Services, Projects, Project Detail, Journal, Article, Contact + 404 | Route crawl (every route 200, bad slug 404); `antislop-copywriting` on all written copy |
| 4 Interactions | Header scroll state, mobile overlay, filters, hover, reveals, view transitions, form states | Recorded click-through of every control (R-35) via Playwright + Edge; keyboard pass; reduced-motion emulation; form invalid → corrected → submit cycle |
| 5 QA | tsc, eslint, production build, responsive sweep, console capture, image checks, a11y and performance review | `code-review`, `simplify`, `antislop-code`; Lighthouse only if it runs (numbers reported only when measured) |
| 6 Polish and deploy prep | Visual fixes, metadata, README, env docs, Vercel instructions | No deployment without your authorization |

## Build log

- **Phase 2 (2026-11-17):** homepage built.
  - Inner routes exist as labelled "In progress" pages so every nav link resolves (R-24) until Phase 3 replaces them.
  - The featured journal story is "Designing Spaces Around Natural Light": its photograph carries a large frame far better than the stone texture.
  - Photographer series reserved for the Phase 3 galleries:
    - `alef_visuals`: Serene Residence
    - `timschmidbauer`: The Solace Apartment
    - `whiterainforest`: Forma Coffee House
    - `nerissa_j_photography`: Nara Retreat

- **Phase 3 (2026-11-17):** inner pages built.
  - Content: six projects (Linea Workspace and Teras House added) and five articles (Courtyards, Joinery added).
  - Photo library: 49 photos.
  - Forma Coffee House and Nara Retreat galleries mix photographers in one palette, because neither photographer has a single-place series. Every photo keeps its own credit.
  - The project filter uses `useSearchParams` inside `<Suspense>`, with the static gallery as the fallback.
  - The contact form is a demonstration: client-side validation, an error summary, and a success state that says nothing was sent.

- **Phase 4 (2026-11-17):** motion.
  - Route crossfade through React `ViewTransition` (150ms out, 300ms in), with the header anchored.
  - Project filter crossfades its grid on the same route.
  - Press 150ms, photo hover 350ms, mobile menu 320ms.
  - Reading content no longer animates. Verified with recorded video.
- **Phase 5 (2026-11-17):** QA.
  - axe 0 violations on 72 page loads.
  - Lighthouse: mobile 92-94, desktop 99-100, accessibility 100.
  - Code-review fixes: no-JS content visible, menu closes on browser back, focused error summary without a live role, preconnect, accurate image `sizes`, dead code removed.
- **Phase 6 (2026-11-17):** polish and documentation.
  - Shared warm-neutral photo grade.
  - Default Open Graph and Twitter metadata, `robots.ts` (noindex by default) and `sitemap.ts`.
  - README with content, photo, environment and Vercel instructions.
  - Not deployed: deployment waits for explicit authorization.

## 11. Defaults I'll apply unless you object

1. **Content volume:** 6 conceptual projects (the brief's 4 plus 2 more, so each filter category shows more than one item) and 5 journal articles (the brief's 3 plus 2, so the journal grid isn't a single pair).
2. **Contact details:**
   - Email `hello@maisonforma.example`. `.example` is a reserved test domain, so it can't belong to a real business.
   - No phone number.
   - Location "Jakarta, Indonesia" with no street address.
   - Social accounts shown as unlinked text marked "sample", so there are no dead links (R-24).
3. **Contact form:** client-side validation with an honest demo result: "This form isn't connected to a server, so nothing was sent." An optional `NEXT_PUBLIC_CONTACT_EMAIL` switches on a real `mailto:` fallback later.
4. **Search indexing off by default** (`robots` noindex), so a fictional studio doesn't surface in searches for real firms. An environment variable turns indexing on.
5. **Favicon:** a serif "M" from the wordmark, with no new logo mark. R-23 requires confirming icons, so object if you want something else.
6. **Git:** `git init` inside `Web/` in Phase 1 so the project has its own history. I commit only when you ask, with no Claude co-author line.
