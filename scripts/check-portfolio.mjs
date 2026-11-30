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
assert.equal(htmlFiles.length, 14, 'Expected all 14 portfolio and utility pages')
const pages = new Map(await Promise.all(htmlFiles.map(async file => [file, await readFile(file, 'utf8')])))
const approvedFiles = new Set(['/logo.png'])
const projectSlugs = ['two-flavors-two-moods','the-product-lineup','inside-and-out','same-characters-different-worlds']
const approvedStill = /^(?:work-(?:campaign-creative|product-cgi|character-design)-[12]-[12]|work-packaging-materials-(?:1-[12]|2-1))$/
const seenStills = new Set()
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
    if (kind === 'img') check(Boolean(attr('alt') || /\salt=""/.test(tag)) && Boolean(attr('width') && attr('height')), `${relative}: image dimensions and alt`)
    if (kind === 'video') check(/\bcontrols\b/.test(tag) && !/\bautoplay\b/.test(tag) && attr('poster'), `${relative}: user-controlled video with a poster`)
    const urls = [attr('src'),attr('poster'), ...(attr('srcset') ?? '').split(',').map(e => e.trim().split(/\s+/)[0])].filter(Boolean)
    for (const url of urls) {
      const name = path.basename(url).split('.')[0]
      const ok = approvedStill.test(name) || ['home-hero-portrait','gerald-jove-closeup','selected-motion-poster','selected-motion'].includes(name)
      check(ok && url.startsWith('/_astro/') && /\.(webp|mp4)$/.test(url), `${relative}: approved optimized media only: ${url}`)
      check((await stat(path.join(dist,url.slice(1))).catch(() => null))?.isFile(), `${relative}: media exists`)
      if (approvedStill.test(name)) seenStills.add(name)
      approvedFiles.add(url)
    }
  }
  check(!/Gerald Kevin Jove|the same product in two different settings/i.test(html), `${relative}: public name and study correction`)
  check(!/\[object Object\]/.test(html), `${relative}: no object interpolation`)
  check(!/(?:[$£€]\s*\d|\/mo\b|Book a Call|Booking January|services are moving|Creative Production Lead)/i.test(html), `${relative}: no sales/pricing or stale title`)
  check(!/href=["'][^"']*\.pdf/i.test(html), `${relative}: source PDFs not exposed`)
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
check(/<img\b(?=[^>]*home-hero-portrait)(?=[^>]*fetchpriority="high")[^>]*>/.test(home), 'Home: priority tall portrait')
check(home.includes('Hi, I’m Gerald Jove.'), 'Home identity')
check([home,work].every(html => !html.includes('Read a scene guide') && html.includes('aria-describedby="reel-description"') && html.includes('id="reel-description"')), 'Both reels keep accessible descriptions without a visible scene guide')
check((home.match(/href="\/creative-work\/projects\/the-product-lineup"/g) ?? []).length === 1, 'Product Lineup appears once on Home')
for (const html of [home,pages.get(path.join(dist,'about/index.html')) ?? '']) check(/<img\b(?=[^>]*gerald-jove-closeup)(?=[^>]*alt="Gerald Jove")[^>]*>/.test(html), 'Both About sections use the supplied close-up')
check(!home.includes('class="cover-index"'), 'Home: no page index')
check([home,work].every(html => /<video\b/.test(html)), 'Home and Work both embed the selected reel')
for (const id of ['campaign-creative', 'product-cgi', 'packaging-materials', 'character-design','motion']) check(work.includes(`id="${id}"`), `Work: deep link ${id}`)
for (const slug of projectSlugs) {
  const url = '/creative-work/projects/' + slug
  check(work.includes(`href="${url}"`), `Work: linked project ${slug}`)
  const detail = pages.get(path.join(dist,url.slice(1),'index.html'))
  check(detail && detail.includes('UV Mapping · Texturing · Lighting · Scene Layout · Rendering') && (detail.includes('Rigging · Posing') === (slug === 'same-characters-different-worlds')), `Project: discipline-specific production credits for ${slug}`)
  check(detail && (detail.match(/class="art-link"/g) ?? []).length >= 3 && detail.includes('Project navigation'), `Project: frames and onward navigation for ${slug}`)
}
const contact = pages.get(path.join(dist, 'contact/index.html')) ?? ''
check(/action="\/api\/contact"/.test(contact), 'Contact keeps same-origin endpoint')
check(/method="POST"/i.test(contact), 'Contact keeps native POST')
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
  check(approvedStill.test(path.basename(url).split('.')[0]), `Approved full-size project image: ${url}`)
  approvedFiles.add(url)
}
for (const file of builtFiles.filter(file => /\.(?:mp4|webm|png|jpe?g|webp|pdf)$/i.test(file))) {
  const url = '/' + path.relative(dist, file).split(path.sep).join('/')
  check(approvedFiles.has(url), `No unreferenced or uncleared media: ${url}`)
}
const about = pages.get(path.join(dist, 'about/index.html')) ?? ''
check(/Feb(?:ruary)? 2025/.test(about), 'Current role uses the supplied February 2025 date')
check(!/January 2025/.test(about), 'Old role date is absent')
check(/AI.assisted/.test(about), 'Technical work retains AI-assisted qualifier')
const xml = (await Promise.all((await files(dist)).filter(file => file.endsWith('.xml')).map(file => readFile(file, 'utf8')))).join('\n')
check(xml.includes('https://geraldjove.com/creative-work</loc>'), 'Sitemap includes Work index')
check(!/https:\/\/geraldjove\.com\/(?:creative-work\/footwear-study-|thank-you|services)/.test(xml), 'Sitemap excludes withdrawn and utility routes')
for (const slug of projectSlugs) check(xml.includes('/creative-work/projects/' + slug), `Sitemap includes project: ${slug}`)
console.log(JSON.stringify({ result:'PASS', pages:htmlFiles.length, assertions:checks, clearedStills:seenStills.size, scope:'Rendered routes, media allowlist, navigation, sitemap and contact markup; not live delivery' },null,2))
