# geraldjove.com

Portfolio of Gerald Jove — 3D Artist & Creative Technologist.

Built with [Astro](https://astro.build) as a fully static site. Every route ships as real HTML: no
client-side router, and no framework runtime on any page.

## Commands

```bash
npm ci
npm run dev      # dev server on :4321
npm run build    # static output to dist/
npm run preview  # serve dist/ locally
npm run check    # astro check (types + template diagnostics)
npm run verify:contact    # synthetic requests; no live submission
npm run verify:portfolio  # run after the build
node scripts/check-seo.mjs
```

Use a current Node.js LTS release (22.18+ for the contact checks).

## Layout

```
src/
  assets/          identity, selected work, gallery and image sources
  components/      .astro components
  content/         page copy as typed modules, plus content collections
    blanks.js      values that are deliberately unfilled — see below
    selected-projects.ts, gallery.ts  case studies and album data
    insights/      schema only; no route yet
  layouts/         BaseLayout — meta, canonical, Open Graph
  pages/           one file per route
  scripts/         small bundled enhancement scripts
  styles/global.css  design tokens and component classes
public/            public CV, local fonts and licences, robots.txt, favicon
```

`src/content.config.ts` defines the collections.

## Two things to know before editing

**1. Copy lives in `src/content/`, not in markup.** Text is edited there; components render it.

**2. `src/content/blanks.js` holds values that are intentionally empty.** These are figures — case
study outcomes, prices, testimonials — that must not be guessed. While a value is `null`, the element
that would display it is omitted from the page rather than filled with a placeholder. `npm run build`
lists everything still open. See `tasks/PRE-LAUNCH-CHECKLIST.md` (local, not committed).

## Interactivity

The homepage project viewer and album lightbox enhance links to project pages and images.
The two 30-second films (Home, Work and their project pages) use native controls,
`preload="none"` and an English captions track. The contact
form posts to `/api/contact` with or without JavaScript. Astro preview serves only the static
site; it does not run the serverless handler or the edge redirects.

No UI framework is installed. Scripts are never inlined into the HTML, because the production
Content-Security-Policy is `script-src 'self'` with no nonce; an inline script would be silently
blocked in production while working in dev.

## Work media

Work, Gallery and the films show self-initiated studies from Vicion Multimedia Production,
the studio Gerald directs. None of the brands is a client. `src/content/work-artwork.ts` and
`src/content/gallery.ts` hold the media, alt text and album order;
`src/content/selected-projects.ts` holds the case studies and the role and tools lines. The
images in `src/assets/work`, `src/assets/gallery` and `src/assets/film` are web-size copies
made by a local importer that stays out of Git. Only these derivatives belong in the
repository, never full-size masters or stock source files. Copy states Gerald's role as
creative direction and AI-assisted production, plus 3D pack modeling on the five brands whose
packs he modeled. Do not claim other hands-on production he did not do.

## Deployment

Vercel builds the static pages and serves the contact function. `vercel.json` sets response
headers, immutable caching for hashed assets, the `/works` → `/services` redirect and the
`www` → `geraldjove.com` redirect. Check both redirects and the live reel after a release.
Only publish the redacted CV and web media. Keep source projects, masters and reviews out of Git.

## Design system

Tokens, type scale, spacing rhythm, motion and measured contrast ratios are documented in
`docs/design-system.md` (local, not committed). `src/styles/global.css` is authoritative.
