// Public deployment settings; both are optional and documented in README.md and .env.example.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

// Maison Forma is fictional, so search indexing stays off unless a deployment opts in.
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'
