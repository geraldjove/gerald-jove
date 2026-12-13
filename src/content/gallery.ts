/**
 * Work → Gallery: static ads and 3D renders beyond the case studies.
 *
 * Gerald's choices, 2026-12-10: agency ads, agency 3D renders and cannabis/THC
 * work; earlier-employer work left out. Ads built on other companies' marks and
 * self-promotion with prices were excluded during curation. Clearance is the
 * same open question as the 15 stills (release decisions G1 and G2): this file
 * makes the gallery buildable, not publishable.
 *
 * Albums group the images by product type, never by brand: rule 4 keeps client
 * names out of this public repository. Cannabis work sits in its own two albums
 * (Gummy Mascots, Vape Pens) plus one beverage, so decision G2 can remove it cleanly.
 *
 * Images are imported locally from the private source folder under neutral
 * names (see README → Work gallery). File numbers are stable IDs in import order;
 * the album order below sets display order. `focus` is
 * the vertical crop point, in percent, of the square thumbnail; the lightbox
 * always shows the whole image. Never put client or brand names in this file.
 */
import { WORK_CATEGORIES } from '@/content/portfolio'
import type { WorkImage } from '@/content/work-artwork'

type CategoryId = 'campaign-creative' | 'product-cgi' | 'packaging-materials' | 'character-design'
interface GalleryEntry { file: string; category: CategoryId; focus: number; alt: string }
interface AlbumEntry { slug: string; title: string; cover: string; images: readonly GalleryEntry[] }
export interface GalleryImage extends WorkImage { file: string; label: string; focus: number }
export interface GalleryAlbum { slug: string; title: string; href: string; cover: GalleryImage; images: readonly GalleryImage[] }

const sources = import.meta.glob<ImageMetadata>('/src/assets/gallery/*.jpg', { eager: true, import: 'default' })

const albumEntries: readonly AlbumEntry[] = [
  {
    slug: 'beverages', title: 'Beverages', cover: 'gallery-39',
    images: [
      { file: 'gallery-39', category: 'campaign-creative', focus: 30, alt: "A bottle of a focus drink stands inside a rock arch at sunrise, under the line Make your morning magic." },
      { file: 'gallery-03', category: 'campaign-creative', focus: 35, alt: "A red boxing glove grips an energy drink can beside the drink's ingredient figures." },
      { file: 'gallery-04', category: 'campaign-creative', focus: 50, alt: "A green sculpted brain floats above a bottle of a focus drink on a pink-to-yellow gradient." },
      { file: 'gallery-06', category: 'campaign-creative', focus: 30, alt: "A green fortune cookie cracks open beside a supplement bottle in a Black Friday ad." },
      { file: 'gallery-12', category: 'campaign-creative', focus: 35, alt: "A green billboard shows a focus-drink bottle and the line Your sign to lock in. Literally." },
      { file: 'gallery-19', category: 'product-cgi', focus: 50, alt: "A red energy drink can with an illustrated skull label on a white background." },
      { file: 'gallery-22', category: 'campaign-creative', focus: 20, alt: "A bottle of a focus drink under a ring of numbers set like a clock dial." },
      { file: 'gallery-25', category: 'campaign-creative', focus: 20, alt: "Hydration sachets in four flavors lined up under the headline Last night happened." },
      { file: 'gallery-24', category: 'product-cgi', focus: 50, alt: "Hydration sachets in four flavors fanned out on a white surface." },
      { file: 'gallery-30', category: 'campaign-creative', focus: 50, alt: "A blue hand holds up a bottled drink against a teal background." },
    ],
  },
  {
    slug: 'supplements-and-snacks', title: 'Supplements & Snacks', cover: 'gallery-07',
    images: [
      { file: 'gallery-07', category: 'campaign-creative', focus: 30, alt: "A silver gum tin on a pink and yellow background under the headline Build a better jawline." },
      { file: 'gallery-05', category: 'campaign-creative', focus: 60, alt: "A smiling runner holds out a chocolate protein bar on a running track, above the line You plan your training. Don’t wing your snack." },
      { file: 'gallery-11', category: 'product-cgi', focus: 50, alt: "Three amber gummies with a sugar-dusted surface on a pale grey background." },
      { file: 'gallery-15', category: 'campaign-creative', focus: 30, alt: "A single orange creatine gummy on a cream background under the line Creatine. But it's candy." },
      { file: 'gallery-17', category: 'campaign-creative', focus: 25, alt: "A silver gum tin balanced on a red apple, with a sales headline above it." },
      { file: 'gallery-27', category: 'campaign-creative', focus: 25, alt: "A glitter-covered hand holds a piece of gum against a black background." },
      { file: 'gallery-31', category: 'campaign-creative', focus: 20, alt: "Two pouches of coffee gummies on a cream background under the line This is not candy." },
      { file: 'gallery-33', category: 'campaign-creative', focus: 20, alt: "A purple pouch of grape creatine gummies beside grapes, under a headline about a new grape obsession." },
      { file: 'gallery-36', category: 'product-cgi', focus: 50, alt: "Pale gum pieces scattered on a dark navy surface." },
    ],
  },
  {
    slug: 'energy-strips-and-pouches', title: 'Energy Strips & Pouches', cover: 'gallery-01',
    images: [
      { file: 'gallery-01', category: 'campaign-creative', focus: 50, alt: "A woman holds a pack of energy mint strips up to her yellow sunglasses, the pack reflected in both lenses." },
      { file: 'gallery-08', category: 'campaign-creative', focus: 25, alt: "A runner sits on a red track holding a pack of energy strips." },
      { file: 'gallery-13', category: 'campaign-creative', focus: 20, alt: "A blue sculpted brain rests on a tin of performance pouches against a deep blue background." },
      { file: 'gallery-20', category: 'campaign-creative', focus: 35, alt: "A hand holds up a blue pack of mint strips against a bright blue background, below a line about fresh thinking." },
      { file: 'gallery-40', category: 'campaign-creative', focus: 30, alt: "A laughing woman holds up a green pack of spearmint energy strips against a blue sky." },
    ],
  },
  {
    slug: 'gummy-mascots', title: 'Gummy Mascots', cover: 'gallery-02',
    images: [
      { file: 'gallery-02', category: 'character-design', focus: 50, alt: "A red cartoon gummy character grins inside a dark green circle." },
      { file: 'gallery-09', category: 'character-design', focus: 25, alt: "Three cartoon gummy characters relax on a sofa in a neon-lit lounge beside packs of gummies." },
      { file: 'gallery-16', category: 'character-design', focus: 50, alt: "A red gummy character model in a T-pose, with white gloves and blue shoes, on a black background." },
      { file: 'gallery-28', category: 'product-cgi', focus: 50, alt: "Three red sugar-coated gummies, close up, on a white background." },
      { file: 'gallery-35', category: 'packaging-materials', focus: 45, alt: "Gummy packs and loose gummies float against a bright green background." },
    ],
  },
  {
    slug: 'vape-pens', title: 'Vape Pens', cover: 'gallery-10',
    images: [
      { file: 'gallery-10', category: 'campaign-creative', focus: 20, alt: "A black vape case stands in a pile of strawberries under a bold red headline." },
      { file: 'gallery-14', category: 'campaign-creative', focus: 40, alt: "A black vape case floats above the shadow of a passing airplane on a grey background." },
      { file: 'gallery-18', category: 'campaign-creative', focus: 20, alt: "A black vape case rises from strawberries and smoke under the headline Straight Gasss." },
      { file: 'gallery-21', category: 'campaign-creative', focus: 50, alt: "A white disposable vape in a mesh bag of green apples beside the headline Green Apple Puffs." },
      { file: 'gallery-23', category: 'campaign-creative', focus: 50, alt: "A vape case sits under two switches labelled stress off and munchies on." },
      { file: 'gallery-26', category: 'campaign-creative', focus: 50, alt: "A black vape case and two pods in front of a large grey number 2." },
      { file: 'gallery-32', category: 'campaign-creative', focus: 35, alt: "A vape pack glows inside a purple ring styled like an incoming phone call." },
      { file: 'gallery-34', category: 'campaign-creative', focus: 30, alt: "A black vape case wrapped in orange smoke and flame under the line big clouds, bigger hits." },
      { file: 'gallery-37', category: 'campaign-creative', focus: 20, alt: "A vape case floats above clouds under the headline Dead pen? Never again." },
      { file: 'gallery-38', category: 'campaign-creative', focus: 50, alt: "A vape pod stands in for the dash between a large 9 and 5 on a red background." },
    ],
  },
]

const categoryTitle = (id: CategoryId) => {
  const category = WORK_CATEGORIES.find(entry => entry.id === id)
  if (!category) throw new Error(`Gallery: unknown category ${id}`)
  return category.title
}

const toImage = ({ file, category, focus, alt }: GalleryEntry): GalleryImage => {
  const source = sources[`/src/assets/gallery/${file}.jpg`]
  if (!source) throw new Error(`Gallery: missing src/assets/gallery/${file}.jpg — rerun the local import`)
  if (!alt.trim() || focus < 0 || focus > 100) throw new Error(`Gallery: ${file} needs alt text and a 0–100 focus`)
  return { source, file, alt, label: categoryTitle(category), focus }
}

/** Fails the build, rather than the page, if albums and imported files disagree. */
export const galleryAlbums: readonly GalleryAlbum[] = albumEntries.map(({ slug, title, cover, images }) => {
  const album = images.map(toImage)
  const coverImage = album.find(image => image.file === cover)
  if (!coverImage) throw new Error(`Gallery: the cover of ${slug} must be one of its own images`)
  return { slug, title, href: `/creative-work/gallery/${slug}`, cover: coverImage, images: album }
})
export const galleryImages: readonly GalleryImage[] = galleryAlbums.flatMap(album => album.images)
const files = galleryImages.map(image => image.file)
if (new Set(files).size !== files.length || files.length !== Object.keys(sources).length) {
  throw new Error('Gallery: every imported file must sit in exactly one album')
}
if (new Set(galleryAlbums.map(album => album.slug)).size !== galleryAlbums.length) throw new Error('Gallery: album slugs must be unique')
