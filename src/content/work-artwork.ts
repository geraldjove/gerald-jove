/** Gerald cleared these 15 stills and this reel for the standard site build. */
export interface WorkImage {
  source: ImageMetadata
  alt: string
}
export type StudyArtwork = Readonly<Record<string, readonly (readonly WorkImage[])[]>>
export interface ReelAsset { src: string; poster: string }
import { getImage } from 'astro:assets'

/** Width ÷ height, so a layout can size each image at its own ratio. */
export const aspect = ({ source }: WorkImage) => source.width / source.height
/** srcset candidates: each slot's largest display width needs a file at least
 *  twice as wide for a 2x screen. Capped at the source; never upscaled. */
export const widthsFor = ({ source }: WorkImage) =>
  source.height > source.width ? [360, 720, source.width] : [480, 800, 1200, Math.min(1600, source.width)]
/** The full-size file an image opens when clicked. */
export const fullSizeUrl = async ({ source }: WorkImage) =>
  (await getImage({ src: source, width: Math.min(1600, source.width), format: 'webp', quality: 88 })).src
import videoUrl from '@/assets/selected-work/selected-motion.mp4?url'
import posterUrl from '@/assets/selected-work/selected-motion-poster.webp?url'
export const reel = { src: videoUrl, poster: posterUrl }

import img122 from '@/assets/selected-work/work-campaign-creative-1-1.jpg'
import img125 from '@/assets/selected-work/work-campaign-creative-1-2.jpg'
import img109 from '@/assets/selected-work/work-campaign-creative-2-1.jpg'
import img117 from '@/assets/selected-work/work-campaign-creative-2-2.jpg'
import img132 from '@/assets/selected-work/work-product-cgi-1-1.jpg'
import img144 from '@/assets/selected-work/work-product-cgi-1-2.jpg'
import img155 from '@/assets/selected-work/work-product-cgi-2-1.jpg'
import img152 from '@/assets/selected-work/work-product-cgi-2-2.jpg'
import img149 from '@/assets/selected-work/work-packaging-materials-1-1.jpg'
import img154 from '@/assets/selected-work/work-packaging-materials-1-2.jpg'
import img163 from '@/assets/selected-work/work-packaging-materials-2-1.jpg'
import img7 from '@/assets/selected-work/work-character-design-1-1.jpg'
import img11 from '@/assets/selected-work/work-character-design-1-2.jpg'
import img164 from '@/assets/selected-work/work-character-design-2-1.jpg'
import img165 from '@/assets/selected-work/work-character-design-2-2.jpg'

export const artwork: StudyArtwork = {
  "campaign-creative": [
    [{ source: img122, alt: "A blue pack of chews sits in front of dumbbells and a folded towel." }, { source: img125, alt: "An orange pack and loose chews sit below the words “No scoop. No shaker. Just chew.”" }],
    [{ source: img109, alt: "A hand holds a small pack out of a car window against a blue sky." }, { source: img117, alt: "An athlete reaches toward the camera with a slim pack on a blue track." }]
  ],
  "product-cgi": [
    [{ source: img132, alt: "A group of illustrated cans shows the same label design in several colors." }, { source: img144, alt: "A blue and white pouch stands behind a row of slim drink-mix sticks." }],
    [{ source: img155, alt: "Two cream-colored coffee pouches stand upright with blue and orange labels." }, { source: img152, alt: "A rectangular tin with rounded corners and a cream patterned lid, seen from above." }]
  ],
  "packaging-materials": [
    [{ source: img149, alt: "Three silver tins show the printed lid, the front edge and the empty interior." }, { source: img154, alt: "A lifted lid casts a shadow inside a shallow metal tin." }],
    [{ source: img163, alt: "White sachets with red, green, blue and orange labels repeat in diagonal rows." }]
  ],
  "character-design": [
    [{ source: img7, alt: "Two bright characters float under a bunch of balloons in a blue sky." }, { source: img11, alt: "An orange character wears red boxing gloves under the lights of a boxing ring." }],
    [{ source: img164, alt: "Three red, yellow and orange characters pose together against a green backdrop." }, { source: img165, alt: "A tight crop of the same three faces fills the frame against green." }]
  ]
}
