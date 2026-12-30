import assert from 'node:assert/strict'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'

// Run after `npm run build`. These checks do not contact any external service.
// 2026-12-18: Work shows Vicion Multimedia Production studies, not agency work.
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
const NEW_BRANDS = ['singalong', 'high-kick', 'loop-pop', 'satin-swan']
const BRANDS = [...NEW_BRANDS, 'golden-coop', 'wingtill', 'cozy-bowl', 'palmlull', 'fizzwren']
const MOCKUP_BRANDS = ['golden-coop', 'wingtill', 'cozy-bowl', 'palmlull']
const FILMS = ['golden-coop', 'wingtill']
// 9:16 product films without sound: no captions file, described like the others.
const SILENT_FILMS = ['singalong', 'high-kick']
const ALL_FILMS = [...FILMS, ...SILENT_FILMS]
const htmlFiles = (await files(dist)).filter(file => file.endsWith('.html'))
// Home, About, Contact, Capabilities, thank-you, 404, Work, 3 withdrawn notices, 9 projects, Gallery, 9 albums.
assert.equal(htmlFiles.length, 29, 'Expected all 29 portfolio and utility pages')
// KeepTogether.astro wraps "hands-on" and "AI-assisted"; read the text without the wrapper.
const pages = new Map(await Promise.all(htmlFiles.map(async file => [file, (await readFile(file, 'utf8')).replace(/<span class="keep">(.*?)<\/span>/g, '$1')])))
// Astro preview doesn't apply Vercel rules. Protect the intended config locally;
// actual edge status, path and query preservation must be rechecked after release.
const { redirects } = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'))
const wwwOnly = [{ type: 'host', value: 'www.geraldjove.com' }]
assert.deepEqual(redirects[0], { source: '/', has: wwwOnly, destination: 'https://geraldjove.com/', permanent: true })
assert.deepEqual(redirects[1], { source: '/:path*', has: wwwOnly, destination: 'https://geraldjove.com/:path*', permanent: true })
assert.ok(redirects.some(rule => rule.source === '/works' && rule.destination === '/services' && rule.permanent))
// The withdrawn agency case studies and albums send old links to their Work views.
const retiredProjects = ['two-flavors-two-moods', 'the-product-lineup', 'inside-and-out', 'same-characters-different-worlds']
const retiredAlbums = ['beverages', 'supplements-and-snacks', 'energy-strips-and-pouches', 'gummy-mascots', 'vape-pens']
for (const slug of retiredProjects) assert.ok(redirects.some(rule => rule.source === `/creative-work/projects/${slug}` && rule.destination === '/creative-work'), `Redirect for retired project ${slug}`)
for (const slug of retiredAlbums) assert.ok(redirects.some(rule => rule.source === `/creative-work/gallery/${slug}` && rule.destination === '/creative-work/gallery'), `Redirect for retired album ${slug}`)

const approvedFiles = new Set(['/logo.png'])
// The public CV (Gerald's decision, 2026-12-10) is the only PDF the site may link.
const PUBLIC_CV = '/gerald-jove-cv.pdf'
const brand = `(?:${BRANDS.join('|')})`
const adName = new RegExp(`^${brand}-ad-(?:0[1-9]|10)$`)
const workName = new RegExp(`^(?:(?:${MOCKUP_BRANDS.join('|')})-mockup-[1-4]|(?:golden-coop|wingtill|palmlull)-site-(?:desktop|mobile)|fizzwren-(?:render|wire|ad-wide)|(?:${NEW_BRANDS.join('|')})-wide)$`)
const filmName = new RegExp(`^(?:${ALL_FILMS.join('|')})-film(?:-poster|\\.en)?$`)
const framesPerProject = { singalong: 5, 'high-kick': 5, 'loop-pop': 5, 'satin-swan': 5, 'golden-coop': 8, wingtill: 8, 'cozy-bowl': 6, palmlull: 8, fizzwren: 5 }
const adsPerAlbum = { singalong: 4, 'high-kick': 10, 'loop-pop': 4, 'satin-swan': 4, 'golden-coop': 10, wingtill: 10, 'cozy-bowl': 10, palmlull: 10, fizzwren: 7 }
const enlargementNames = html => Array.from(html.matchAll(/<a\b[^>]*class="art-link"[^>]*href="([^"]+)"/g), match => path.basename(match[1]).split('.')[0])
const seenWork = new Set()
const seenAds = new Set()
const GALLERY_COUNT = 69
const ALBUM_COUNT = 9
// Nothing from the agency set may survive in any rendered page.
const retired = /work-(?:campaign-creative|product-cgi|packaging-materials|character-design)|gallery-\d{2}\b|selected-motion|home-proof-product-cutaway|two-flavors-two-moods|the-product-lineup|inside-and-out|same-characters-different-worlds/
// Gerald's studio created these brands: say so, so employers never read them as client work.
const DISCLOSURE = 'Self-initiated case studies from my studio, combining hands-on 3D and creative direction with AI-assisted production.'
// Gerald, 2026-12-31: AI-assisted production is said openly, next to the hands-on craft. These
// phrases stay out: they would describe a piece as machine-made instead of directed by him.
const aiWording = /AI[- ]assisted imagery|AI[- ]generated|computer[- ]generated|image generation/i
let checks = 0
function check(condition, label) { assert.ok(condition, label); checks++ }
function routeFile(url) {
  return path.join(dist, url.pathname === '/' ? 'index.html' : url.pathname.endsWith('.html') ? url.pathname.slice(1) : `${url.pathname.slice(1)}/index.html`)
}
for (const [file, html] of pages) {
  const relative = path.relative(dist, file)
  check((html.match(/<h1(?:\s|>)/g) ?? []).length === 1, `${relative}: one h1`)
  check(!/<script\b(?![^>]*\bsrc=)[^>]*>/i.test(html), `${relative}: no inline scripts`)
  check(!retired.test(html), `${relative}: no retired agency media or routes`)
  for (const [, kind, tag] of html.matchAll(/<(img|video|source|iframe|track)\b([^>]*)>/gi)) {
    check(kind !== 'iframe', `${relative}: no external embeds`)
    const attr = key => tag.match(new RegExp(`\\s${key}="([^"]+)"`))?.[1]
    // Decorative images may have an empty alt; Astro writes alt="" as a bare alt.
    if (kind === 'img') check(Boolean(attr('alt') || /\salt(?:="")?(?=[\s>\/])/.test(tag)) && Boolean(attr('width') && attr('height')), `${relative}: image dimensions and alt`)
    // The poster can load immediately; keep the video opt-in.
    if (kind === 'video') check(/\bcontrols\b/.test(tag) && !/\bautoplay\b/.test(tag) && attr('poster') && attr('preload') === 'none' && attr('aria-label') && attr('aria-describedby'), `${relative}: user-controlled, labelled and described video with a poster, nothing preloaded`)
    if (kind === 'track') check(attr('kind') === 'captions' && attr('srclang') === 'en', `${relative}: English captions track`)
    const urls = [attr('src'), attr('poster'), ...(attr('srcset') ?? '').split(',').map(e => e.trim().split(/\s+/)[0])].filter(Boolean)
    for (const url of urls) {
      const name = path.basename(url).split('.')[0] + (url.includes('.en.') ? '.en' : '')
      const signature = relative === 'index.html' && name === 'gerald-jove-signature'
      const ok = signature || name === 'gerald-jove-closeup' || adName.test(name) || workName.test(name) || filmName.test(name)
      check(ok && url.startsWith('/_astro/') && /\.(webp|mp4|vtt)$/.test(url), `${relative}: approved optimized media only: ${url}`)
      check((await stat(path.join(dist, url.slice(1))).catch(() => null))?.isFile(), `${relative}: media exists`)
      if (workName.test(name)) seenWork.add(name)
      if (adName.test(name)) seenAds.add(name)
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
const page = route => pages.get(path.join(dist, route, 'index.html')) ?? ''
const home = pages.get(path.join(dist, 'index.html')) ?? ''
const work = page('creative-work')
const describedBy = (html, film) => html.includes(`aria-describedby="${film}-film-description"`) && html.includes(`id="${film}-film-description"`)
// The signature is the loading priority, not the first project below the fold.
check(/<h1\b[^>]*>\s*<img\b(?=[^>]*gerald-jove-signature)(?=[^>]*alt="Gerald Jove")(?=[^>]*fetchpriority="high")[^>]*>/.test(home), 'Home: priority signature with public name')
check(home.includes('3D Artist &amp; Creative Technologist') && home.includes('Open to remote full-time roles from January 2027.'), 'Home role and approved availability line')
check((home.match(/data-feature="/g) ?? []).length === 9 && (home.match(/class="grid-card"/g) ?? []).length === 3 && !/class="work-card"/.test(home), 'Nine brand features and an even row of three websites')
// Phones show one whole 4:5 picture per brand instead of a cropped wide one (Gerald, 2026-12-31).
const tallFrames = Array.from(home.matchAll(/<div class="scene-tall"[^>]*>\s*<img\b[^>]*?\bwidth="(\d+)" height="(\d+)"/g), match => Number(match[2]) / Number(match[1]))
check(tallFrames.length === BRANDS.length && tallFrames.every(ratio => ratio === 1.25), 'Home: one 4:5 phone picture per brand')
check(home.includes('data-feature="golden-coop"') && /<img\b(?=[^>]*golden-coop-mockup-4)[^>]*>/.test(home), 'Golden Coop counter on its project stage')
for (const step of ['-1', '1']) check(home.includes(`data-step="${step}"`), `Manual project step ${step}`)
// Home's website cards open the project page, which links to the live demo (2026-12-31).
check(!/creative-work#[a-z-]+-site/.test(home), 'Home: website cards open the project page')
check(home.includes('Self-initiated case studies'), 'Home: says the brands are the studio’s own')
for (const href of BRANDS.map(id => `/creative-work/projects/${id}`)) check(home.includes(`href="${href}"`), `Home features ${href}`)
check((home.match(/golden-coop-film-poster/g) ?? []).length === 1 && describedBy(home, 'golden-coop'), 'Home shows the Golden Coop film once, described for screen readers')
check([home, work, ...Array.from(pages.entries()).filter(([file]) => file.includes(`${path.sep}projects${path.sep}`)).map(([, html]) => html)]
  .every(html => !/class="(?:project-mount|project-card)"/.test(html)), 'No fixed 16:9 work mounts (they letterboxed every image)')
check([home, work].every(html => !html.includes('Read a scene guide')), 'No visible scene guide')
check(ALL_FILMS.every(film => describedBy(work, film)) && (work.match(/<video\b/g) ?? []).length === 4 && (work.match(/<track\b/g) ?? []).length === FILMS.length, 'Work shows all four films, each described, captions on the two with sound')
for (const html of [home, page('about')]) check(/<img\b(?=[^>]*gerald-jove-closeup)(?=[^>]*alt="Gerald Jove")[^>]*>/.test(html), 'Both About sections use the supplied close-up')
check(!home.includes('class="cover-index"'), 'Home: no page index')
for (const id of [...BRANDS, 'motion', 'golden-coop-site', 'wingtill-site', 'palmlull-site']) check(work.includes(`id="${id}"`), `Work: deep link ${id}`)
check(work.includes(DISCLOSURE), 'Work: self-initiated, hands-on and AI-assisted')
check(page('creative-work/gallery').includes(DISCLOSURE), 'Gallery: same line as Work')
check(/AI-assisted production/.test(home), 'Home: hands-on 3D with AI-assisted production')
check([...pages.values()].every(html => !html.includes('none of them is a client')), 'Old client line is gone')
for (const [file, html] of pages) {
  const relative = path.relative(dist, file)
  if (relative === 'index.html' || relative.startsWith('creative-work')) check(!aiWording.test(html), `${relative}: no wording that calls the work machine-made`)
}
const enlargedOnWork = enlargementNames(work)
check(enlargedOnWork.length === 6, 'Three sites (desktop and phone) open from Work')
const enlarged = [...enlargedOnWork]
for (const slug of BRANDS) {
  const url = '/creative-work/projects/' + slug
  check(work.includes(`href="${url}"`), `Work: linked project ${slug}`)
  // Role lists bind each "·" to the word before it with a no-break space.
  const detail = page(url.slice(1)).replaceAll(' ', ' ')
  check(detail.includes('Creative Direction') && detail.includes('Made with'), `Project: role and tools for ${slug}`)
  check(detail.includes('AI-Assisted Production'), `Project: AI-assisted credit for ${slug}`)
  // Gerald modelled the packs of the four 3D brands himself (2026-12-31); the older brands keep one role.
  check(detail.includes('3D Pack Modeling') === [...NEW_BRANDS, 'fizzwren'].includes(slug), `Project: modeling credit only where confirmed for ${slug}`)
  // Gerald's decision, 2026-12-18: project pages have no My contribution section.
  check(!/My contribution|class="contribution"/.test(detail), `Project: no contribution section for ${slug}`)
  check(!/I (?:modeled|modelled|rigged|rendered|textured|designed|drew|built|animated|made)\b|by myself|on my own/.test(detail), `Project: no hands-on production claim for ${slug}`)
  const frames = enlargementNames(detail)
  check(frames.length === framesPerProject[slug] && detail.includes('Project navigation'), `Project: frames and onward navigation for ${slug}`)
  check(detail.includes(`href="/creative-work/gallery/${slug}"`) && detail.includes(`See all ${adsPerAlbum[slug]} ads`), `Project: links to all ${adsPerAlbum[slug]} ${slug} ads`)
  check(/<video\b/.test(detail) === ALL_FILMS.includes(slug) && (!ALL_FILMS.includes(slug) || describedBy(detail, slug)), `Project: film where one exists for ${slug}`)
  enlarged.push(...frames)
}
check(enlarged.every(name => adName.test(name) || workName.test(name)), 'Every enlargement is an approved Vicion still')
check(seenWork.size === 16 + 6 + 3 + 4, 'All 16 mockups, 6 site shots, 3 Fizzwren frames and 4 wide heroes are in use')
// Work → Gallery: the index lists albums; each album page holds its ads.
const galleryIndex = page('creative-work/gallery')
const albumLinks = Array.from(galleryIndex.matchAll(/<a\b[^>]*class="album-card"[^>]*href="(\/creative-work\/gallery\/[a-z0-9-]+)"/g), match => match[1])
check(albumLinks.length === ALBUM_COUNT && new Set(albumLinks).size === ALBUM_COUNT && BRANDS.every(id => albumLinks.includes(`/creative-work/gallery/${id}`)), `Gallery index links ${ALBUM_COUNT} brand albums`)
check(!/class="gallery-tile"/.test(galleryIndex), 'Gallery index shows albums, not loose images')
const albumPages = albumLinks.map(href => [href, pages.get(routeFile(new URL(href, 'https://portfolio.invalid'))) ?? ''])
const imagesInAlbums = []
for (const [href, album] of albumPages) {
  const tiles = Array.from(album.matchAll(/<a\b[^>]*class="gallery-tile"[^>]*>([\s\S]*?)<\/a>/g))
  const links = tiles.map(([tile]) => path.basename(tile.match(/href="([^"]+)"/)?.[1] ?? '').split('.')[0])
  const albumSlug = href.split('/').at(-1)
  check(tiles.length === adsPerAlbum[albumSlug] && new Set(links).size === tiles.length && links.every(name => adName.test(name) && name.startsWith(albumSlug)), `${href}: all of its own ads, each opening full size without JavaScript`)
  check(tiles.every(([, inner]) => /<img\b[^>]*\salt="[^"]+"/.test(inner)), `${href}: every image has descriptive alt text`)
  check(/<dialog\b[^>]*data-lightbox/.test(album) && /<script\b[^>]*type="module"[^>]*src="\/_astro\//.test(album), `${href}: viewer is a dialog driven by a bundled module`)
  const onward = Array.from(album.matchAll(/class="album-card"[^>]*href="([^"]+)"/g), match => match[1])
  check(onward.length === ALBUM_COUNT - 1 && !onward.includes(href) && onward.every(link => albumLinks.includes(link)), `${href}: links on to every other album`)
  imagesInAlbums.push(...links)
}
check(imagesInAlbums.length === GALLERY_COUNT && new Set(imagesInAlbums).size === GALLERY_COUNT && seenAds.size === GALLERY_COUNT, `All ${GALLERY_COUNT} ads sit in exactly one album`)
for (const [html, active, state] of [[work, '/creative-work', 'page'], [galleryIndex, '/creative-work/gallery', 'page'], ...albumPages.map(([, html]) => [html, '/creative-work/gallery', 'true'])]) {
  const views = html.match(/<nav\b[^>]*aria-label="Work views"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? ''
  check(views.includes('href="/creative-work"') && views.includes('href="/creative-work/gallery"') && views.includes(`href="${active}" aria-current="${state}"`) && (views.match(/aria-current=/g) ?? []).length === 1, `Work views switch marks ${active} as the current ${state === 'page' ? 'page' : 'section'}`)
}
const contact = page('contact')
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
for (const html of pages.values()) for (const [, url] of html.matchAll(/href="(\/_astro\/[^"/]+\.webp)"/g)) {
  const name = path.basename(url).split('.')[0]
  check(adName.test(name) || workName.test(name), `Approved full-size Vicion still: ${url}`)
  approvedFiles.add(url)
}
for (const file of builtFiles.filter(file => /\.(?:mp4|webm|vtt|png|jpe?g|webp|pdf)$/i.test(file))) {
  const url = '/' + path.relative(dist, file).split(path.sep).join('/')
  check(approvedFiles.has(url), `No unreferenced or unapproved media: ${url}`)
}
const about = page('about')
check(about.includes('id="creative-technology"') && about.includes('https://github.com/geraldjove/after-effects-radial-carousel/tree/v1.6.5'), 'About links the documented creative technology example')
const capabilities = page('services')
// A stale build can still have valid media names. Compare the actual film files too.
for (const film of ALL_FILMS) {
  for (const [name, attribute] of [[`${film}-film.mp4`, 'src'], [`${film}-film-poster.webp`, 'poster'], ...(FILMS.includes(film) ? [[`${film}-film.en.vtt`, 'src']] : [])]) {
    const stem = name.slice(0, name.lastIndexOf('.'))
    const ext = name.slice(name.lastIndexOf('.') + 1)
    const urls = [...approvedFiles].filter(url => url.startsWith(`/_astro/${stem}.`) && url.endsWith(`.${ext}`))
    check(urls.length === 1, `One compiled ${name}`)
    const [url] = urls
    const source = await readFile(path.join(root, 'src/assets/film', name))
    check(source.equals(await readFile(path.join(dist, url.slice(1)))), `Compiled ${name} matches the source`)
    const players = film === 'golden-coop' ? [home, work, page('creative-work/projects/golden-coop')] : [work, page(`creative-work/projects/${film}`)]
    check(players.every(html => html.includes(`${attribute}="${url}"`)), `Every ${film} player uses ${name}`)
    if (name === 'golden-coop-film-poster.webp') check(capabilities.includes(`src="${url}"`), 'Capabilities uses the Golden Coop film cover')
  }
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
check(!retired.test(xml), 'Sitemap lists no retired agency routes')
for (const slug of BRANDS) check(xml.includes('/creative-work/projects/' + slug + '</loc>'), `Sitemap includes project: ${slug}`)
console.log(JSON.stringify({ result: 'PASS', pages: htmlFiles.length, assertions: checks, workStills: seenWork.size, galleryAds: seenAds.size, galleryAlbums: albumLinks.length, films: ALL_FILMS.length, scope: 'Rendered routes, media allowlist, disclosure, navigation, sitemap and contact markup; not live delivery' }, null, 2))
