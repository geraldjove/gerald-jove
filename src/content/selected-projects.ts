import { WORK_CATEGORIES } from './portfolio'
import { artwork, films, type ReelAsset, type WorkImage } from './work-artwork'

/*
 * Case studies: Vicion Multimedia Production, December 2026 (replaced the agency
 * work on 2026-12-18). Gerald's recorded role is creative direction: he set each
 * brief, chose the name and the finish to aim for, reviewed every round and
 * approved the finals. The four 3D brands of January 2027 were added on 2026-12-31.
 * Write only claims the project records support; never say
 * he modelled, drew, rendered or built a piece himself.
 */
// Gerald, 2026-12-31: case studies combine "hands on creative" with "ai assisted tools".
const AI_ROLE = 'AI-Assisted Production'
const ROLE = `Creative Direction · ${AI_ROLE}`
// Gerald, 2026-12-31: "yes I modelled them myself", about the can, sachet, box and bottle.
// Same day, about the Fizzwren can: "Yes i modelled it."
// "Pack" keeps the credit to those models; noodles, ice and sets are not his models.
const PACK_ROLE = `Creative Direction · 3D Pack Modeling · ${AI_ROLE}`

interface Study {
  title: string
  caption: string
  frames: readonly WorkImage[]
}
interface Featured {
  slug: string
  lead: Study
  tools: string
  /** Defaults to ROLE. */
  roles?: string
  /** The brand's live site, where one was built. */
  site?: string
  film?: ReelAsset
}

const rows = (id: string) => artwork[id] ?? []
const frames = (id: string) => rows(id).flat()

// Slugs double as Work anchors and gallery album slugs.
const featured: Record<string, Featured> = {
  singalong: {
    slug: 'singalong',
    lead: {
      title: 'Singalong Cola — Can Design, 3D Ads & Film',
      caption: 'A cola with its name in big cream script on a red can. One 3D can fills a shelf, floats in ice and holds up in a close-up of every drop.',
      frames: frames('singalong'),
    },
    tools: 'Blender · Illustrator · Photoshop · After Effects',
    roles: PACK_ROLE,
    film: films.singalong,
  },
  'high-kick': {
    slug: 'high-kick',
    lead: {
      title: 'High Kick — Packaging, 3D Ads & Film',
      caption: 'Snack noodles in Spiced Vinegar and Soy-Calamansi. The packs are 3D, and so is every noodle on the plate.',
      frames: frames('high-kick'),
    },
    tools: 'Blender · Photoshop',
    roles: PACK_ROLE,
    film: films['high-kick'],
  },
  'loop-pop': {
    slug: 'loop-pop',
    lead: {
      title: 'Loop Pop — Can Design & 3D Ads',
      caption: 'Fruit soda in two flavors. The double O in the name became a pinball track, and one silver ball rolls from one ad into the next.',
      frames: frames('loop-pop'),
    },
    tools: 'Blender · Photoshop',
    roles: PACK_ROLE,
  },
  'satin-swan': {
    slug: 'satin-swan',
    lead: {
      title: 'Satin Swan — Packaging & 3D Ads',
      caption: 'Jasmine shampoo and Coconut Milk bath soap. The metal cap, the foil sachet and the paper box each get their own light.',
      frames: frames('satin-swan'),
    },
    tools: 'Blender · Photoshop',
    roles: PACK_ROLE,
  },
  'golden-coop': {
    slug: 'golden-coop',
    lead: {
      title: 'Golden Coop — Identity, Ads, Film & Ordering Site',
      caption: 'Kiko, the Golden Coop rooster, wears a chef’s hat for a comb. Look for him on the takeout bag, above the counter and in the film.',
      frames: frames('golden-coop'),
    },
    tools: 'Illustrator · Photoshop · After Effects · Next.js · Licensed stock photography',
    site: 'https://golden-coop.netlify.app',
    film: films['golden-coop'],
  },
  wingtill: {
    slug: 'wingtill',
    lead: {
      title: 'Wingtill — Identity, Ads, Film & Landing Page',
      caption: 'A digital wallet for families sending money home. Before a transfer goes through, the app shows who you are paying and how much.',
      frames: frames('wingtill'),
    },
    tools: 'Illustrator · Photoshop · After Effects · Next.js · Licensed stock photography',
    site: 'https://wingtill.netlify.app',
    film: films.wingtill,
  },
  'cozy-bowl': {
    slug: 'cozy-bowl',
    lead: {
      title: 'Cozy Bowl — Identity, Packaging & Ads',
      caption: 'In the Cozy Bowl logo, one curl doubles as a noodle and a trail of steam. It appears on the mami and pancit packs and on the shipping carton.',
      frames: frames('cozy-bowl'),
    },
    tools: 'Illustrator · Photoshop · Licensed stock photography',
  },
  palmlull: {
    slug: 'palmlull',
    lead: {
      title: 'Palmlull — Identity, Ads & Storefront',
      caption: 'A Manila street awning inspired the orange print on Palmlull’s black tees. The same shape appears on the hang tag.',
      frames: frames('palmlull'),
    },
    tools: 'Illustrator · Photoshop · Next.js · Licensed stock photography',
    site: 'https://palmlull.netlify.app',
  },
  fizzwren: {
    slug: 'fizzwren',
    lead: {
      title: 'Fizzwren — Identity, Blender Renders & Ads',
      caption: 'Sparkling water in calamansi, mango and pomelo, with a small wren as its mark. Compare the calamansi can’s wireframe with the finished render.',
      frames: frames('fizzwren'),
    },
    tools: 'Blender · Illustrator · Photoshop',
    roles: PACK_ROLE,
  },
}

export const projects = WORK_CATEGORIES.filter(category => category.kind === 'image').map(category => {
  const project = featured[category.id]
  if (!project) throw new Error(`Missing featured project for ${category.id}`)
  return {
    ...project,
    category,
    roles: project.roles ?? ROLE,
    href: `/creative-work/projects/${project.slug}`,
    album: `/creative-work/gallery/${project.slug}`,
  }
})
export type Project = typeof projects[number]

/**
 * One captioned card. In WorkRows.astro: with `href` the whole card is one
 * link; without it, each image opens its full-size file. CardGrid.astro always
 * links the card and shows its first frame.
 */
export interface WorkCard {
  id?: string
  eyebrow: string
  title: string
  line: string
  href?: string
  frames: readonly WorkImage[]
}
export type WorkRow = readonly WorkCard[]

const project = (id: string) => {
  const match = projects.find(entry => entry.category.id === id)
  if (!match) throw new Error(`Unknown project ${id}`)
  return match
}
/**
 * A project's lead 4:5 ad, linking to its page. Two wide mockups can't share a
 * row above the 32rem minimum row height, so Work pairs portrait ads instead;
 * the landscape lead frame stays on Home's stage and the project page.
 */
function projectCard(id: string): WorkCard {
  const { category, lead, roles, href } = project(id)
  const cover = rows(id)[1]?.[0]
  if (!cover || cover.source.height <= cover.source.width) throw new Error(`Expected a portrait lead ad for ${id}`)
  return { id: category.id, eyebrow: category.title, title: lead.title, line: `Role · ${roles}`, href, frames: [cover] }
}

/** The last row of each site-building brand holds its desktop and phone shots. */
const siteFrames = (id: string) => {
  const last = rows(id).at(-1) ?? []
  if (last.length !== 2) throw new Error(`Expected a desktop and phone shot for ${id}`)
  return last
}

// The three websites: full frames on Work, one linked card each on Home.
interface SiteStudy { id: string; title: string; line: string; frames: readonly WorkImage[] }
const sites: readonly SiteStudy[] = [
  {
    id: 'golden-coop-site', title: 'Golden Coop — Ordering Site',
    line: 'Menu, cart and store finder, opening on the holiday bucket.',
    frames: siteFrames('golden-coop'),
  },
  {
    id: 'wingtill-site', title: 'Wingtill — Landing Page',
    line: 'One page for the app: three-tap transfers, early bill payment and a scam check.',
    frames: siteFrames('wingtill'),
  },
  {
    id: 'palmlull-site', title: 'Palmlull — Storefront',
    line: 'Collection, product pages, lookbook, bag and checkout screens.',
    frames: siteFrames('palmlull'),
  },
]
const SITE_EYEBROW = 'Website'

/** The default social card. */
export const heroProject = project('golden-coop')
export const homeFeatures = projects

/** Home's More work: one even row of the three sites, each linking to its frames on Work. */
export const homeMore: readonly WorkCard[] = sites.map(site => ({
  eyebrow: SITE_EYEBROW, title: site.title, line: site.line,
  // The project page also links to the live demo; the Work section only shows two pictures of it.
  href: `/creative-work/projects/${site.id.replace(/-site$/, '')}`, frames: site.frames.slice(0, 1),
}))

export const workCaseStudyRows: readonly WorkRow[] = [
  [projectCard('singalong'), projectCard('high-kick'), projectCard('loop-pop')],
  [projectCard('satin-swan'), projectCard('golden-coop'), projectCard('wingtill')],
  [projectCard('cozy-bowl'), projectCard('palmlull'), projectCard('fizzwren')],
]

/** A desktop and phone pair is too wide to share a row, so each site gets its own. */
export const workMoreRows: readonly WorkRow[] = sites.map(site => [
  { id: site.id, eyebrow: SITE_EYEBROW, title: site.title, line: site.line, frames: site.frames },
])
