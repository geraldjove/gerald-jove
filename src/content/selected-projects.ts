import { WORK_CATEGORIES } from './portfolio'
import { artwork, type WorkImage } from './work-artwork'

// The cleared stills are filed by discipline, not by project. Sharing a
// folder is not evidence that two products belong to the same campaign.
const [[blueGummies, orangeGummies], [mintStrips, snackBar]] = artwork['campaign-creative']
const [[energyCans, hydrationPouch], [coffeePouches, printedLid]] = artwork['product-cgi']
const [[tinLineup, liftedLid], [hydrationSticks]] = artwork['packaging-materials']
const [[balloons, boxing], [characterGroup, expressions]] = artwork['character-design']

const productionRoles = '3D Modeling · UV Mapping · Texturing · Lighting · Scene Layout · Rendering'

interface Study {
  title: string
  caption: string
  frames: readonly WorkImage[]
}

// Keep the original slugs and category IDs for inbound links.
const featured: Record<string, { slug: string; lead: Study; focus: string }> = {
  'campaign-creative': {
    slug: 'two-flavors-two-moods',
    lead: {
      title: 'Creatine Gummies — Product Advertising',
      caption: 'A blue raspberry pouch sits among dumbbells and a towel. For the orange flavor, the pack stands beside the gummies themselves.',
      frames: [blueGummies, orangeGummies],
    },
    focus: 'I modeled, textured and lit the products for both ads. I used cool blue for the gym scene and warm orange for the second flavor, keeping the pouch at the center of each composition.',
  },
  'product-cgi': {
    slug: 'the-product-lineup',
    lead: {
      title: 'Energy Drink Cans — Product Visualization',
      caption: 'Staggered rows of cans show how the same illustrated label reads in different colors.',
      frames: [energyCans],
    },
    focus: 'I modeled the can, mapped the label around its curved surface and lit the metal tops. I arranged the cans in rows so the colors and flavor names are visible across the front.',
  },
  'packaging-materials': {
    slug: 'inside-and-out',
    lead: {
      title: 'Hinged Gum Tins — Packaging CGI',
      caption: 'Open and closed views of a hinged tin show its printed lid, rounded rim and bare metal interior.',
      frames: [tinLineup, liftedLid, printedLid],
    },
    focus: 'I modeled and textured the tin and lit it both open and closed. With the patterned lid raised, its shadow shows the depth of the metal tray; from above, the print is visible across the lid.',
  },
  'character-design': {
    slug: 'same-characters-different-worlds',
    lead: {
      title: 'Gummy Characters — 3D Design and Posing',
      caption: 'A cast of gummy characters hangs from balloons, steps into a boxing ring and poses for a group portrait.',
      frames: [balloons, boxing, characterGroup, expressions],
    },
    focus: 'I designed, modeled and rigged the characters, then posed and lit them for each scene. The orange character hangs on in the balloon scene and raises its gloves in the ring. The close-up gives the eyebrows and mouths room to carry the expressions.',
  },
}

export const projects = WORK_CATEGORIES.filter(category => category.kind === 'image').map(category => {
  const project = featured[category.id]
  if (!project) throw new Error(`Missing featured project for ${category.id}`)
  const roles = category.id === 'character-design'
    ? `Character Design · Rigging · Posing · ${productionRoles}` : productionRoles
  return { ...project, category, roles, href: `/creative-work/projects/${project.slug}` }
})
export type Project = typeof projects[number]

// Standalone examples on Work, not supporting frames for the case studies.
// `id` is the Work page anchor that Home's cards link to.
const additionalStudies = {
  mint: {
    id: 'mint-strips',
    category: 'campaign-creative',
    title: 'Mint Strips — Car Window Ad',
    caption: 'A hand holds the small carton against open sky, away from the dark edge of the car window.',
    frames: [mintStrips],
  },
  snack: {
    id: 'snack-bar',
    category: 'campaign-creative',
    title: 'Snack Bar — Track Ad',
    caption: 'The runner holds the wrapper close to the camera, with the blue lanes behind her.',
    frames: [snackBar],
  },
  hydration: {
    id: 'hydration-drink-mix',
    category: 'packaging-materials',
    title: 'Hydration Drink Mix — Packaging Renders',
    caption: 'The first view pairs the pouch with individual sticks. The second arranges the sticks in diagonal rows by color.',
    frames: [hydrationPouch, hydrationSticks],
  },
  coffee: {
    id: 'coffee-pouches',
    category: 'product-cgi',
    title: 'Coffee Gummy Pouches — Product Render',
    caption: 'Two pouches face forward on a gray surface. Light catches the folds along their sealed edges.',
    frames: [coffeePouches],
  },
} as const

/**
 * One captioned card in a justified row (WorkRows.astro). With `href` the whole
 * card is one link; without it, each image opens its full-size file.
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

const categoryTitle = (id: string) => WORK_CATEGORIES.find(category => category.id === id)?.title ?? ''
const project = (id: string) => projects.find(entry => entry.category.id === id)!

function projectCard(id: string, frames?: readonly WorkImage[], anchor = false): WorkCard {
  const { category, lead, roles, href } = project(id)
  return { id: anchor ? category.id : undefined, eyebrow: category.title, title: lead.title, line: `Role · ${roles}`, href, frames: frames ?? lead.frames }
}
function studyCard(study: typeof additionalStudies[keyof typeof additionalStudies], linkToWork: boolean): WorkCard {
  return {
    id: linkToWork ? undefined : study.id,
    eyebrow: categoryTitle(study.category),
    title: study.title,
    line: study.caption,
    href: linkToWork ? `/creative-work#${study.id}` : undefined,
    frames: study.frames,
  }
}

/** The first feature is also the default social card. Home never shows character work. */
export const heroProject = project('product-cgi')
export const homeFeatures = [heroProject, project('packaging-materials'), project('campaign-creative')]

/** The remaining three studies link directly to their full frames on Work. */
export const homeRows: readonly WorkRow[] = [
  [studyCard(additionalStudies.coffee, true), studyCard(additionalStudies.mint, true), studyCard(additionalStudies.snack, true)],
]

export const workCaseStudyRows: readonly WorkRow[] = [
  [projectCard('campaign-creative', undefined, true), projectCard('product-cgi', undefined, true)],
  [projectCard('packaging-materials', [tinLineup], true), projectCard('character-design', [balloons, boxing], true)],
]

export const workMoreRows: readonly WorkRow[] = [
  [studyCard(additionalStudies.mint, false), studyCard(additionalStudies.snack, false), studyCard(additionalStudies.coffee, false)],
  [studyCard(additionalStudies.hydration, false)],
]
