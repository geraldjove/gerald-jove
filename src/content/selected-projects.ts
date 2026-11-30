import { WORK_CATEGORIES } from './portfolio'
import { artwork } from './work-artwork'

// The artist supplied these contributions; the role line applies to both studies.
const productionRoles = "3D Modeling · UV Mapping · Texturing · Lighting · Scene Layout · Rendering"
const featured: Record<string,{slug:string; focus:string}> = {
  "campaign-creative": {
    "slug": "two-flavors-two-moods",
    "focus": "I created both ad visuals from the 3D models through UV mapping, texturing, lighting, scene layout and rendering. I used cool blue for the gym scene and warm orange for the second flavor, keeping the product easy to spot in both."
  },
  "product-cgi": {
    "slug": "the-product-lineup",
    "focus": "I modeled, UV-mapped and textured the products, then built the lighting and layout and rendered the final images. I arranged each lineup to make the shapes, finishes and packaging easy to compare."
  },
  "packaging-materials": {
    "slug": "inside-and-out",
    "focus": "I handled the 3D modeling, UV mapping, texturing, scene layout, lighting and rendering. I showed the tin open and closed so the lid artwork, rim and interior finish each get a clear view."
  },
  "character-design": {
    "slug": "same-characters-different-worlds",
    "focus": "I handled the character design, 3D modeling, UV mapping, texturing, rigging, posing, scene layout, lighting and final rendering. From the balloon scene to the boxing ring, every character and scene was built and rendered by me."
  }
}
export const projects = WORK_CATEGORIES.filter(c => c.kind === 'image').map(category => {
  const studies = (category.studies ?? []).map((study,i) => {
    const frames = artwork[category.id]?.[i]
    if (!frames?.length) throw new Error(`Missing selected frames: ${category.id} / ${study.title}`)
    return { ...study, frames }
  })
  const selection = featured[category.id]
  if (!selection || !studies.length) throw new Error(`Missing selected project: ${category.id}`)
  const roles = category.id === 'character-design'
    ? `Character Design · Rigging · Posing · ${productionRoles}` : productionRoles
  return { category, studies, lead: studies[0], roles, ...selection, href: `/creative-work/projects/${selection.slug}` }
})
export type Project = typeof projects[number]
