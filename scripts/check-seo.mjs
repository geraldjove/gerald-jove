// Run after `npm run build`: node scripts/check-seo.mjs [build-directory]. No HTTP requests.
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

const dist = path.resolve(process.argv[2] ?? 'dist')
const read = file => readFileSync(path.join(dist, file), 'utf8')
const locations = xml => Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1])
const robots = read('robots.txt')
const sitemap = new URL(robots.match(/^Sitemap:\s*(\S+)$/mi)?.[1] ?? '')
assert.equal(sitemap.href, 'https://geraldjove.com/sitemap-index.xml', 'robots must advertise the preferred origin')
const indexes = locations(read(sitemap.pathname))
assert.deepEqual(indexes, [new URL('/sitemap-0.xml', sitemap).href])
const listed = locations(read('/sitemap-0.xml'))
const indexable = []
const noindex = new Set(['/404', '/services', '/thank-you', ...['01','02','03'].map(id => `/creative-work/footwear-study-${id}`)])
const files = readdirSync(dist, { recursive: true }).filter(file => file.endsWith('.html'))
const images = new Set()

for (const file of files) {
  const html = read(file)
  const route = '/' + file.split(path.sep).join('/').replace(/(?:^|\/)index\.html$|\.html$/g, '')
  const canonical = new URL(route, sitemap).href
  // These are Astro's generated static tags, not arbitrary remote HTML.
  const head = html.split('</head>')[0]
  assert.deepEqual(Array.from(head.matchAll(/<link rel="canonical" href="([^"]+)"/g), m => m[1]), [canonical], file)
  function meta(key) {
    const tag = new RegExp(`<meta (?:name|property)="${key}" content="([^"]+)"`, 'g')
    const values = Array.from(head.matchAll(tag), match => match[1])
    assert.equal(values.length, 1, `${route}: expected one ${key}`)
    return values[0]
  }
  assert.equal(meta('og:url'), canonical, file)
  if (noindex.has(route)) assert.equal(meta('robots'), 'noindex, follow', file)
  else {
    assert.doesNotMatch(head, /<meta name="robots"[^>]*noindex/i, file)
    indexable.push(canonical)
  }
  const image = new URL(meta('og:image'))
  assert.equal(image.origin, sitemap.origin, file)
  assert.equal(image.href, meta('twitter:image'), file)
  assert.equal(meta('og:image:alt'), meta('twitter:image:alt'), file)
  const project = route.startsWith('/creative-work/projects/')
  // A project's landscape lead frame, or the Golden Coop counter everywhere else (2026-12-18).
  assert.match(image.pathname, project ? /^\/_astro\/(?:(?:golden-coop|wingtill|cozy-bowl|palmlull)-mockup-[1-4]|fizzwren-render|(?:singalong|high-kick|loop-pop|satin-swan)-wide)\.[\w-]+\.webp$/ : /^\/_astro\/golden-coop-mockup-4\.[\w-]+\.webp$/, file)
  const displayedOn = route === '/' || project ? html : read('index.html')
  assert.match(displayedOn.split('</head>')[1], new RegExp(image.pathname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' \\d+w'), `${route}: preview must be a displayed gallery rendition`)
  assert.equal(readFileSync(path.join(dist, image.pathname)).toString('ascii', 8, 12), 'WEBP', file)
  images.add(image.href)
  const type = project ? 'CreativeWork' : route === '/' ? 'WebSite' : route === '/about' ? 'ProfilePage' : null
  if (type) {
    assert.ok(html.includes(`itemtype="https://schema.org/${type}"`), file)
    assert.ok(html.includes('itemtype="https://schema.org/Person"'), file)
  }
  assert.doesNotMatch(html, /<script\b(?![^>]*\bsrc=)[^>]*>/i, file)
}
assert.equal(files.length - indexable.length, noindex.size, 'All protected noindex routes are present')
assert.deepEqual(listed.sort(), indexable.sort(), 'Only indexable rendered canonicals belong in the sitemap')
console.log(`PASS: ${files.length} pages, ${listed.length} sitemap URLs, ${noindex.size} noindex routes, ${images.size} preview images.`)
