import assert from 'node:assert/strict'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'

// Run after `npm run build`. These checks do not contact any external service.
const root = process.cwd()
const dist = path.join(root, 'dist')
async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(entries.map(entry => {
    const file = path.join(directory, entry.name)
    return entry.isDirectory() ? files(file) : [file]
  }))
  return nested.flat()
}
const htmlFiles = (await files(dist)).filter(file => file.endsWith('.html'))
assert.equal(htmlFiles.length, 20, 'Expected all 20 portfolio and utility pages')
const pages = new Map(await Promise.all(htmlFiles.map(async file => [file, await readFile(file, 'utf8')])))
// Astro preview doesn't apply Vercel rules. Protect the intended config locally;
// actual edge status, path and query preservation must be rechecked after release.
const { redirects } = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'))
// The production wildcard redirected deep links but returned 200 at the bare www origin.
const wwwOnly = [{ type: 'host', value: 'www.geraldjove.com' }]
assert.deepEqual(redirects[0], { source: '/', has: wwwOnly, destination: 'https://geraldjove.com/', permanent: true })
assert.deepEqual(redirects[1], { source: '/:path*', has: wwwOnly, destination: 'https://geraldjove.com/:path*', permanent: true })
assert.ok(redirects.some(rule => rule.source === '/works' && rule.destination === '/services' && rule.permanent))
const approvedFiles = new Set(['/logo.png'])
// The public CV (Gerald's decision, 2026-12-10) is the only PDF the site may link.
// It is built from the private master résumé with phone and email removed.
const PUBLIC_CV = '/gerald-jove-cv.pdf'
const projectSlugs = ['two-flavors-two-moods','the-product-lineup','inside-and-out','same-characters-different-worlds']
const framesPerProject = { 'two-flavors-two-moods': 2, 'the-product-lineup': 1, 'inside-and-out': 3, 'same-characters-different-worlds': 4 }
const enlargementNames = html => Array.from(html.matchAll(/<a\b[^>]*class="art-link"[^>]*href="([^"]+)"/g), match => path.basename(match[1]).split('.')[0])
const approvedStill = /^(?:work-(?:campaign-creative|product-cgi|character-design)-[12]-[12]|work-packaging-materials-(?:1-[12]|2-1))$/
const seenStills = new Set()
// Work → Gallery (Gerald's request, 2026-12-10): neutral names only, never source filenames.
const galleryStill = /^gallery-\d{2}$/
const GALLERY_COUNT = 39
const ALBUM_COUNT = 5
const seenGallery = new Set()
let checks = 0
function check(condition, label) { assert.ok(condition, label); checks++ }
function routeFile(url) {
  return path.join(dist, url.pathname === '/' ? 'index.html' : url.pathname.endsWith('.html') ? url.pathname.slice(1) : `${url.pathname.slice(1)}/index.html`)
}
for (const [file, html] of pages) {
  const relative = path.relative(dist, file)
  check((html.match(/<h1(?:\s|>)/g) ?? []).length === 1, `${relative}: one h1`)
  check(!/<script\b(?![^>]*\bsrc=)[^>]*>/i.test(html), `${relative}: no inline scripts`)
  for (const [, kind, tag] of html.matchAll(/<(img|video|source|iframe)\b([^>]*)>/gi)) {
    check(kind !== 'iframe', `${relative}: no external embeds`)
    const attr = key => tag.match(new RegExp(`\\s${key}="([^"]+)"`))?.[1]
    // Decorative images may have an empty alt; Astro writes alt="" as a bare alt.
    if (kind === 'img') check(Boolean(attr('alt') || /\salt(?:="")?(?=[\s>\/])/.test(tag)) && Boolean(attr('width') && attr('height')), `${relative}: image dimensions and alt`)
    // The poster can load immediately; keep the video opt-in.
    if (kind === 'video') check(/\bcontrols\b/.test(tag) && !/\bautoplay\b/.test(tag) && attr('poster') && attr('preload') === 'none', `${relative}: user-controlled video with a poster, nothing preloaded`)
    const urls = [attr('src'),attr('poster'), ...(attr('srcset') ?? '').split(',').map(e => e.trim().split(/\s+/)[0])].filter(Boolean)
    for (const url of urls) {
      const name = path.basename(url).split('.')[0]
      const signature = relative === 'index.html' && name === 'gerald-jove-signature'
      const ok = signature || approvedStill.test(name) || galleryStill.test(name) || ['gerald-jove-closeup','selected-motion-poster','selected-motion'].includes(name)
      check(ok && url.startsWith('/_astro/') && /\.(webp|mp4)$/.test(url), `${relative}: approved optimized media only: ${url}`)
      check((await stat(path.join(dist,url.slice(1))).catch(() => null))?.isFile(), `${relative}: media exists`)
      if (approvedStill.test(name)) seenStills.add(name)
      if (galleryStill.test(name)) { seenGallery.add(name); check(relative.startsWith(path.join('creative-work','gallery') + path.sep), `${relative}: gallery images stay in the gallery`) }
      approvedFiles.add(url)
    }
  }
  check(!/Gerald Kevin Jove|the same product in two different settings/i.test(html), `${relative}: public name and study correction`)
  check(!/\[object Object\]/.test(html), `${relative}: no object interpolation`)
  check(!/(?:[$£€]\s*\d|\/mo\b|Book a Call|Booking January|services are moving|Creative Production Lead)/i.test(html), `${relative}: no sales/pricing or stale title`)
  check(!/href=["'][^"']*\.pdf/i.test(html.replaceAll(`href="${PUBLIC_CV}"`, '')), `${relative}: no PDF other than the public CV is linked`)
  check(html.includes(`href="${PUBLIC_CV}"`), `${relative}: CV one click away`)
  approvedFiles.add(PUBLIC_CV)
  // Gerald's decision, 2026-12-10: no email address on the site, form only.
  check(!/mailto:|@gmail\./i.test(html), `${relative}: no email address`)
  const primaryNav = html.match(/<nav\b[^>]*aria-label="Primary"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? ''
  check(!primaryNav.includes('href="/services"') && !/Let’s Talk/.test(html), `${relative}: employer-first navigation`)
  check(!/name=["'](?:budget|service)["']/i.test(html), `${relative}: no sales qualification fields`)
  check(/<nav\b[^>]*aria-label="Primary"/.test(html), `${relative}: primary navigation`)
  check(!/data-newsletter=|class="newsletter__/.test(html), `${relative}: closed newsletter omitted`)
  for (const [, href] of html.matchAll(/\bhref="([^"]+)"/g)) {
    if (!href.startsWith('/') && !href.startsWith('#')) continue
    const current = new URL(relative === 'index.html' ? '/' : '/' + relative.replace(/\/index\.html$/, ''), 'https://portfolio.invalid')
    const target = new URL(href, current)
    if (path.extname(target.pathname) && !target.pathname.endsWith('.html')) {
      check((await stat(path.join(dist, target.pathname.slice(1))).catch(() => null))?.isFile(), `${relative}: asset ${href}`)
      continue
    }
    const targetHtml = pages.get(routeFile(target))
    check(targetHtml !== undefined, `${relative}: internal link ${href}`)
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1))
      check(targetHtml.includes(`id="${id}"`), `${relative}: anchor ${href}`)
    }
  }
}
const home = pages.get(path.join(dist, 'index.html')) ?? ''
const work = pages.get(path.join(dist, 'creative-work/index.html')) ?? ''
check(seenStills.size === 15, 'All 15 separately cleared stills are in use')
// The signature is the loading priority, not the first project below the fold.
check(/<h1\b[^>]*>\s*<img\b(?=[^>]*gerald-jove-signature)(?=[^>]*alt="Gerald Jove")(?=[^>]*fetchpriority="high")[^>]*>/.test(home), 'Home: priority signature with public name')
check(home.includes('3D Artist &amp; Creative Technologist') && home.includes('Open to remote full-time roles from January 2027.'), 'Home role and approved availability line')
check((home.match(/data-feature="/g) ?? []).length === 3 && (home.match(/class="work-card"/g) ?? []).length === 3, 'Three project features and three additional studies')
check(home.includes('data-feature="product-cgi"') && /<img\b(?=[^>]*work-product-cgi-1-1)[^>]*>/.test(home), 'Product still on the first project stage')
for (const step of ['-1', '1']) check(home.includes(`data-step="${step}"`), `Manual project step ${step}`)
for (const href of ['/creative-work/projects/two-flavors-two-moods','/creative-work/projects/the-product-lineup','/creative-work/projects/inside-and-out','/creative-work#coffee-pouches','/creative-work#mint-strips','/creative-work#snack-bar']) check(home.includes(`href="${href}"`), `Home features ${href}`)
// Decision G2 is open: the character work stays on Work but is not promoted on Home.
check(!home.includes('work-character-design') && !home.includes('same-characters-different-worlds'), 'Home: no character work')
check((home.match(/selected-motion-poster/g) ?? []).length === 1, 'Home shows the reel poster once')
check([home, work, ...Array.from(pages.entries()).filter(([file]) => file.includes(`${path.sep}projects${path.sep}`)).map(([, html]) => html)]
  .every(html => !/class="(?:project-mount|project-card)"/.test(html)), 'No fixed 16:9 work mounts (they letterboxed every image)')
check([home,work].every(html => !html.includes('Read a scene guide') && html.includes('aria-describedby="reel-description"') && html.includes('id="reel-description"')), 'Both reels keep accessible descriptions without a visible scene guide')
check((home.match(/href="\/creative-work\/projects\/the-product-lineup"/g) ?? []).length === 1, 'Product Lineup appears once on Home')
for (const html of [home,pages.get(path.join(dist,'about/index.html')) ?? '']) check(/<img\b(?=[^>]*gerald-jove-closeup)(?=[^>]*alt="Gerald Jove")[^>]*>/.test(html), 'Both About sections use the supplied close-up')
check(!home.includes('class="cover-index"'), 'Home: no page index')
check([home,work].every(html => /<video\b/.test(html)), 'Home and Work both embed the selected reel')
for (const id of ['campaign-creative', 'product-cgi', 'packaging-materials', 'character-design','motion']) check(work.includes(`id="${id}"`), `Work: deep link ${id}`)
const enlargedStills = enlargementNames(work)
check(enlargedStills.length === 5, 'Five additional stills open from the Work index')
for (const slug of projectSlugs) {
  const url = '/creative-work/projects/' + slug
  check(work.includes(`href="${url}"`), `Work: linked project ${slug}`)
  // Role lists bind each "·" to the word before it with a no-break space.
  const detail = pages.get(path.join(dist,url.slice(1),'index.html'))?.replaceAll(' ', ' ')
  check(detail && detail.includes('UV Mapping · Texturing · Lighting · Scene Layout · Rendering') && (detail.includes('Rigging · Posing') === (slug === 'same-characters-different-worlds')), `Project: discipline-specific production credits for ${slug}`)
  const frames = enlargementNames(detail)
  check(frames.length === framesPerProject[slug] && detail.includes('Project navigation'), `Project: frames and onward navigation for ${slug}`)
  enlargedStills.push(...frames)
}
check(enlargedStills.length === 15 && new Set(enlargedStills).size === 15 && enlargedStills.every(name => seenStills.has(name)), 'All 15 cleared stills enlarge under one relevant project or sample')
// Work → Gallery albums (2026-12-10): the index lists albums; each album page holds its images.
const galleryIndex = pages.get(path.join(dist, 'creative-work/gallery/index.html')) ?? ''
const albumLinks = Array.from(galleryIndex.matchAll(/<a\b[^>]*class="album-card"[^>]*href="(\/creative-work\/gallery\/[a-z0-9-]+)"/g), match => match[1])
check(albumLinks.length === ALBUM_COUNT && new Set(albumLinks).size === ALBUM_COUNT, `Gallery index links ${ALBUM_COUNT} albums`)
check(!/class="gallery-tile"/.test(galleryIndex), 'Gallery index shows albums, not loose images')
const albumPages = albumLinks.map(href => [href, pages.get(routeFile(new URL(href, 'https://portfolio.invalid'))) ?? ''])
const imagesInAlbums = []
for (const [href, album] of albumPages) {
  const tiles = Array.from(album.matchAll(/<a\b[^>]*class="gallery-tile"[^>]*>([\s\S]*?)<\/a>/g))
  const links = tiles.map(([tile]) => path.basename(tile.match(/href="([^"]+)"/)?.[1] ?? '').split('.')[0])
  check(tiles.length > 0 && new Set(links).size === tiles.length && links.every(name => galleryStill.test(name)), `${href}: every tile opens its own full-size image without JavaScript`)
  check(tiles.every(([, inner]) => /<img\b[^>]*\salt="[^"]+"/.test(inner)), `${href}: every image has descriptive alt text`)
  check(/<dialog\b[^>]*data-lightbox/.test(album) && /<script\b[^>]*type="module"[^>]*src="\/_astro\//.test(album), `${href}: viewer is a dialog driven by a bundled module`)
  const onward = Array.from(album.matchAll(/class="album-card"[^>]*href="([^"]+)"/g), match => match[1])
  check(onward.length === ALBUM_COUNT - 1 && !onward.includes(href) && onward.every(link => albumLinks.includes(link)), `${href}: links on to every other album`)
  imagesInAlbums.push(...links)
}
check(imagesInAlbums.length === GALLERY_COUNT && new Set(imagesInAlbums).size === GALLERY_COUNT && seenGallery.size === GALLERY_COUNT, `All ${GALLERY_COUNT} gallery images sit in exactly one album`)
for (const [html, active, state] of [[work, '/creative-work', 'page'], [galleryIndex, '/creative-work/gallery', 'page'], ...albumPages.map(([, html]) => [html, '/creative-work/gallery', 'true'])]) {
  const views = html.match(/<nav\b[^>]*aria-label="Work views"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? ''
  check(views.includes('href="/creative-work"') && views.includes('href="/creative-work/gallery"') && views.includes(`href="${active}" aria-current="${state}"`) && (views.match(/aria-current=/g) ?? []).length === 1, `Work views switch marks ${active} as the current ${state === 'page' ? 'page' : 'section'}`)
}
const contact = pages.get(path.join(dist, 'contact/index.html')) ?? ''
check(/action="\/api\/contact"/.test(contact), 'Contact keeps same-origin endpoint')
check(/method="POST"/i.test(contact), 'Contact keeps native POST')
check(/<select\b[^>]*name="inquiryType"[^>]*>/.test(contact) && !/<select\b(?=[^>]*name="inquiryType")(?=[^>]*\brequired\b)[^>]*>/.test(contact), 'Optional native inquiry selector')
for (const value of ['employment', 'freelance', 'creative-technology']) check(contact.includes(`value="${value}"`), `Inquiry option ${value}`)
check(contact.includes('Send Message'), 'Recruiter-facing submit label')
for (const name of ['name', 'email', 'company', 'deadline', 'message', '_gotcha']) {
  check(contact.includes(`name="${name}"`), `Contact field retained: ${name}`)
}
for (const name of ['name', 'email', 'deadline', 'message', 'company']) {
  const field = contact.match(new RegExp('<(?:input|select|textarea)\\b[^>]*\\bname="' + name + '"[^>]*>', 'i'))?.[0] ?? ''
  check(/\srequired(?:\s|=|>)/.test(field) === (!['company', 'deadline'].includes(name)), `Contact requiredness retained: ${name}`)
}
check(/<input\b(?=[^>]*\bname="deadline")(?=[^>]*\btype="text")[^>]*>/.test(contact), 'Deadline accepts free text')
check(!/name="timeline"/.test(contact), 'Old timing dropdown is absent')
const builtFiles = await files(dist)
for (const file of builtFiles.filter(file => file.endsWith('.css'))) {
  const css = await readFile(file, 'utf8')
  for (const [, url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    check(/\.woff2?(?:\?.*)?$/.test(url) && !/^(?:https?:)?\/\//.test(url), `${path.basename(file)}: CSS URLs only reference local fonts`)
  }
}
// getImage() generates enlargement URLs in href, not srcset. Validate those too.
for (const html of pages.values()) for (const [,url] of html.matchAll(/href="(\/_astro\/[^"/]+\.webp)"/g)) {
  const name = path.basename(url).split('.')[0]
  check(approvedStill.test(name) || galleryStill.test(name), `Approved full-size project or gallery image: ${url}`)
  approvedFiles.add(url)
}
for (const file of builtFiles.filter(file => /\.(?:mp4|webm|png|jpe?g|webp|pdf)$/i.test(file))) {
  const url = '/' + path.relative(dist, file).split(path.sep).join('/')
  check(approvedFiles.has(url), `No unreferenced or uncleared media: ${url}`)
}
const about = pages.get(path.join(dist, 'about/index.html')) ?? ''
check(about.includes('id="creative-technology"') && about.includes('https://github.com/geraldjove/after-effects-radial-carousel/tree/v1.6.5'), 'About links the documented creative technology example')
const capabilities = pages.get(path.join(dist, 'services/index.html')) ?? ''
// A stale build can still have valid media names. Compare the actual files too.
for (const name of ['selected-motion.mp4', 'selected-motion-poster.webp']) {
  const [stem, ext] = name.split('.')
  const urls = [...approvedFiles].filter(url => url.startsWith(`/_astro/${stem}.`) && url.endsWith(`.${ext}`))
  check(urls.length === 1, `One compiled ${name}`)
  const [url] = urls
  const source = await readFile(path.join(root, 'src/assets/selected-work', name))
  check(source.equals(await readFile(path.join(dist, url.slice(1)))), `Compiled ${name} matches the source`)
  const attribute = ext === 'mp4' ? 'src' : 'poster'
  check([home, work].every(html => html.includes(`${attribute}="${url}"`)), `Both players use ${name}`)
  if (ext === 'webp') check(capabilities.includes(`src="${url}"`), 'Capabilities uses the same reel cover')
}
check(capabilities.includes('href="/about#creative-technology"') && capabilities.includes('Radial Carousel for After Effects'), 'Capabilities shows the documented workflow and links its case study')
check(/Feb(?:ruary)? 2025/.test(about), 'Current role uses the supplied February 2025 date')
check(!/January 2025/.test(about), 'Old role date is absent')
check(/AI.assisted/.test(about), 'Technical work retains AI-assisted qualifier')
const xml = (await Promise.all((await files(dist)).filter(file => file.endsWith('.xml')).map(file => readFile(file, 'utf8')))).join('\n')
check(xml.includes('https://geraldjove.com/creative-work</loc>'), 'Sitemap includes Work index')
check(xml.includes('https://geraldjove.com/creative-work/gallery</loc>'), 'Sitemap includes the Work gallery')
for (const href of albumLinks) check(xml.includes('https://geraldjove.com' + href + '</loc>'), `Sitemap includes album ${href}`)
check(!/https:\/\/geraldjove\.com\/(?:creative-work\/footwear-study-|thank-you|services)/.test(xml), 'Sitemap excludes withdrawn and utility routes')
for (const slug of projectSlugs) check(xml.includes('/creative-work/projects/' + slug), `Sitemap includes project: ${slug}`)
console.log(JSON.stringify({ result:'PASS', pages:htmlFiles.length, assertions:checks, clearedStills:seenStills.size, galleryImages:seenGallery.size, galleryAlbums:albumLinks.length, scope:'Rendered routes, media allowlist, navigation, sitemap and contact markup; not live delivery' },null,2))
