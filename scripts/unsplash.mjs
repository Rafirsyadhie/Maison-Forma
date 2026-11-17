// Dev-only photo curation through the official Unsplash API. Never shipped; the site only shows the recorded URLs.
// Run with the key from .env.local:
//   node --env-file=.env.local scripts/unsplash.mjs check
//   node --env-file=.env.local scripts/unsplash.mjs search "warm minimal living room" [portrait|landscape|squarish] [page]
//   node --env-file=.env.local scripts/unsplash.mjs user <username> [page]
//   node --env-file=.env.local scripts/unsplash.mjs pick <libraryKey> <photoId>
// Search results are cached in .evidence/unsplash/ (gitignored) with an HTML contact sheet for review.
// `pick` records the photo in src/data/photo-library.json and calls its download_location, as the API guidelines require.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const API = 'https://api.unsplash.com'
const ROOT = path.resolve(import.meta.dirname, '..')
const CACHE = path.join(ROOT, '.evidence', 'unsplash')
const LIBRARY = path.join(ROOT, 'src', 'data', 'photo-library.json')

const key = process.env.UNSPLASH_ACCESS_KEY
if (!key || key === 'paste_your_access_key_here') {
  throw new Error('UNSPLASH_ACCESS_KEY is missing in .env.local')
}

process.on('uncaughtException', (err) => {
  console.error(err.message)
  process.exitCode = 1
})

async function api(pathname) {
  const res = await fetch(`${API}${pathname}`, { headers: { Authorization: `Client-ID ${key}`, 'Accept-Version': 'v1' } })
  const remaining = res.headers.get('x-ratelimit-remaining')
  if (!res.ok) {
    // Throw instead of process.exit(): exiting with a fetch still open crashes libuv on Windows.
    throw new Error(`HTTP ${res.status} for ${pathname.split('?')[0]} (rate limit remaining: ${remaining}): ${(await res.text()).slice(0, 200)}`)
  }
  return { data: await res.json(), remaining, limit: res.headers.get('x-ratelimit-limit') }
}

// Unsplash+ photos need a paid license, so they are never offered as candidates.
const usable = (p) => !p.premium && !p.plus

function summarize(p) {
  return {
    id: p.id,
    width: p.width,
    height: p.height,
    color: p.color,
    description: p.alt_description ?? p.description ?? '',
    raw: p.urls.raw,
    small: p.urls.small,
    user: { name: p.user.name, username: p.user.username, profileUrl: p.user.links.html },
    downloadLocation: p.links.download_location,
  }
}

// API text goes into a local HTML file, so escape it before writing.
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

function writeSheet(name, photos) {
  mkdirSync(CACHE, { recursive: true })
  writeFileSync(path.join(CACHE, `${name}.json`), JSON.stringify(photos, null, 2))
  const cells = photos
    .map(
      (p, i) =>
        `<figure><img src="${esc(p.small)}" alt=""><figcaption><b>${i + 1}</b> ${esc(p.id)} · ${p.width}×${p.height} · ${esc(p.user.username)}<br>${esc(p.description.slice(0, 70))}</figcaption></figure>`,
    )
    .join('\n')
  const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:16px;background:#f3efe8;font:12px/1.3 system-ui;color:#39352f}
main{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
figure{margin:0}img{width:100%;height:260px;object-fit:cover;display:block;background:#d6c8b5}
figcaption{padding-top:4px}</style><main>${cells}</main>`
  writeFileSync(path.join(CACHE, `${name}.html`), html)
  photos.forEach((p, i) => console.log(`${String(i + 1).padStart(2)} ${p.id}  ${p.width}x${p.height}  ${p.user.username.padEnd(20)} ${p.description.slice(0, 60)}`))
  console.log(`sheet: .evidence/unsplash/${name}.html`)
}

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50)
}

function findCached(id) {
  if (!existsSync(CACHE)) return null
  for (const f of readdirSync(CACHE).filter((f) => f.endsWith('.json'))) {
    const hit = JSON.parse(readFileSync(path.join(CACHE, f), 'utf8')).find((p) => p.id === id)
    if (hit) return hit
  }
  return null
}

const [cmd, ...args] = process.argv.slice(2)

// Each command's required arguments; a missing one would otherwise become the string "undefined"
// and spend a rate-limited request.
const required = { search: 1, user: 1, pick: 2 }
if (required[cmd] && args.length < required[cmd]) {
  throw new Error(`"${cmd}" needs ${required[cmd]} argument(s); see the usage at the top of the file`)
}

if (cmd === 'check') {
  const { data, remaining, limit } = await api('/search/photos?query=interior&per_page=1')
  console.log(`key OK · search total for "interior": ${data.total} · rate limit ${remaining}/${limit} remaining this hour`)
} else if (cmd === 'search') {
  const [query, orientation, page = '1'] = args
  const params = new URLSearchParams({ query, per_page: '24', page, content_filter: 'high' })
  if (orientation) params.set('orientation', orientation)
  const { data, remaining } = await api(`/search/photos?${params}`)
  writeSheet(`search-${slug(query)}${orientation ? `-${orientation}` : ''}-p${page}`, data.results.filter(usable).map(summarize))
  console.log(`rate limit remaining: ${remaining}`)
} else if (cmd === 'user') {
  const [username, page = '1'] = args
  const { data, remaining } = await api(`/users/${encodeURIComponent(username)}/photos?per_page=30&page=${page}`)
  writeSheet(`user-${slug(username)}-p${page}`, data.filter(usable).map(summarize))
  console.log(`rate limit remaining: ${remaining}`)
} else if (cmd === 'pick') {
  const [libraryKey, id] = args
  let p = findCached(id)
  if (!p) {
    const { data } = await api(`/photos/${encodeURIComponent(id)}`)
    if (!usable(data)) throw new Error(`${id} is an Unsplash+ photo; it needs a paid license`)
    p = summarize(data)
  }
  // Required by the API guidelines when an app uses a photo; the response itself is not needed.
  await api(new URL(p.downloadLocation).pathname + new URL(p.downloadLocation).search)
  const library = existsSync(LIBRARY) ? JSON.parse(readFileSync(LIBRARY, 'utf8')) : {}
  library[libraryKey] = {
    id: p.id,
    src: p.raw,
    width: p.width,
    height: p.height,
    color: p.color,
    credit: { name: p.user.name, profileUrl: p.user.profileUrl },
    unsplashDescription: p.description,
  }
  const sorted = Object.fromEntries(Object.entries(library).sort(([a], [b]) => a.localeCompare(b)))
  writeFileSync(LIBRARY, `${JSON.stringify(sorted, null, 2)}\n`)
  console.log(`picked ${id} as "${libraryKey}" (${p.width}x${p.height}, ${p.user.name}); download tracked`)
} else {
  console.log('commands: check | search <query> [orientation] [page] | user <username> [page] | pick <key> <id>')
}
