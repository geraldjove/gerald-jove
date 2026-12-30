/**
 * Work → Gallery: the approved feed ads from Vicion Multimedia Production at their
 * 1080 × 1350 delivery size: ten per brand, and the seven Fizzwren ads published
 * on vicion.io (numbers 1, 2, 3, 4, 6, 8 and 10 of its set). Added 2026-12-31: four
 * 3D slides each for Singalong, High Kick, Loop Pop and Satin Swan, and six High Kick ads.
 *
 * Replaced the agency gallery on 2026-12-18 at Gerald's request. These brands were
 * created by the studio, so albums are named by brand. That differs from the old
 * product-type albums, which existed to keep client names out of this public repo.
 * Rule 4 still applies to any client work.
 *
 * Files come from the local, gitignored importer
 * (docs/2026-12-18-vicion-portfolio/import-vicion.py) as `<brand>-ad-NN.jpg`, where NN
 * is the ad number in the brand's approved set. The album order below sets display
 * order. `label` is the ad's own headline, shown over the tile on hover. `focus` is
 * the vertical crop point, in percent, of the square thumbnail; the lightbox always
 * shows the whole ad.
 */
import type { WorkImage } from '@/content/work-artwork'

interface GalleryEntry { file: string; label: string; focus: number; alt: string }
interface AlbumEntry { slug: string; title: string; cover: string; images: readonly GalleryEntry[] }
export interface GalleryImage extends WorkImage { file: string; label: string; focus: number }
export interface GalleryAlbum { slug: string; title: string; href: string; cover: GalleryImage; images: readonly GalleryImage[] }

const sources = import.meta.glob<ImageMetadata>('/src/assets/gallery/*.jpg', { eager: true, import: 'default' })

const albumEntries: readonly AlbumEntry[] = [
  {
    slug: 'singalong', title: 'Singalong Cola', cover: 'singalong-ad-01',
    images: [
      { file: 'singalong-ad-01', label: 'How cold can 3D get?', focus: 0, alt: 'Singalong ad: a tilted red cola can among flying ice cubes, under the headline How cold can 3D get?' },
      { file: 'singalong-ad-02', label: 'It starts as a label.', focus: 0, alt: 'Singalong ad: the flat red label beside a bare silver can, under the headline It starts as a label.' },
      { file: 'singalong-ad-03', label: 'One model.', focus: 0, alt: 'Singalong ad: rows of red cola cans under the headline One model. Enough to fill a shelf.' },
      { file: 'singalong-ad-04', label: 'Every drop is 3D.', focus: 0, alt: 'Singalong ad: a close-up of water beads on the red label, under the headline Every drop is 3D.' },
    ],
  },
  {
    slug: 'high-kick', title: 'High Kick', cover: 'high-kick-ad-01',
    images: [
      { file: 'high-kick-ad-01', label: 'Hungry yet?', focus: 0, alt: 'High Kick ad: a red snack noodle pack beside noodles lifted by chopsticks, under the headline Hungry yet?' },
      { file: 'high-kick-ad-02', label: 'Even the noodles are 3D.', focus: 0, alt: 'High Kick ad: the same noodles half as plain gray strands and half coated in sauce, under the headline Even the noodles are 3D.' },
      { file: 'high-kick-ad-03', label: 'Chili Red', focus: 0, alt: 'High Kick ad: a red Spiced Vinegar pack among red chilies, under the headline Chili Red.' },
      { file: 'high-kick-ad-04', label: 'Citrus Green', focus: 0, alt: 'High Kick ad: a green Soy-Calamansi pack among calamansi and leaves, under the headline Citrus Green.' },
      { file: 'high-kick-ad-05', label: 'Vinegar belongs on noodles.', focus: 0, alt: 'High Kick ad: a red Spiced Vinegar pack on a heap of noodles, under the headline Vinegar belongs on noodles.' },
      { file: 'high-kick-ad-06', label: '3 PM. Bring a fork.', focus: 0, alt: 'High Kick ad: a green Soy-Calamansi pack beside calamansi on pale green, with the words 3 PM. Bring a fork.' },
      { file: 'high-kick-ad-07', label: 'Spiced Vinegar or Soy-Calamansi?', focus: 0, alt: 'High Kick ad: a red and a green pack on a split background, with the words Spiced Vinegar or Soy-Calamansi? You’re the tiebreaker.' },
      { file: 'high-kick-ad-08', label: '“One bite lang.”', focus: 0, alt: 'High Kick ad: two red packs beside a dark pack outline reading Grab an extra pack, under the quote One bite lang.' },
      { file: 'high-kick-ad-09', label: 'Weighing in at 12 g…', focus: 0, alt: 'High Kick ad: a pack standing in a boxing ring under spotlights, with the words Weighing in at 12 g and High Kick!' },
      { file: 'high-kick-ad-10', label: '2 packs for ₱10', focus: 45, alt: 'High Kick ad: a red and a green pack on yellow above the offer 2 packs for ₱10, Friday, Jan 15, 2027 only.' },
    ],
  },
  {
    slug: 'loop-pop', title: 'Loop Pop', cover: 'loop-pop-ad-01',
    images: [
      { file: 'loop-pop-ad-01', label: 'Two flavors. One 3D arcade.', focus: 0, alt: 'Loop Pop ad: a pink and a yellow soda can between looping pinball tracks, under the headline Two flavors. One 3D arcade.' },
      { file: 'loop-pop-ad-02', label: 'See the double O?', focus: 0, alt: 'Loop Pop ad: two round pinball tracks behind a pink can repeat the double O in its name, under the headline See the double O?' },
      { file: 'loop-pop-ad-03', label: 'Pineapple + Pink Guava', focus: 0, alt: 'Loop Pop ad: a pink Pineapple and Pink Guava can on turquoise, with a yellow rail and half a silver ball at the right edge.' },
      { file: 'loop-pop-ad-04', label: 'Pineapple + Tamarind', focus: 0, alt: 'Loop Pop ad: a yellow Pineapple and Tamarind can on purple, where the same rail and the other half of the silver ball continue.' },
    ],
  },
  {
    slug: 'satin-swan', title: 'Satin Swan', cover: 'satin-swan-ad-01',
    images: [
      { file: 'satin-swan-ad-01', label: 'Three ways to catch the light.', focus: 0, alt: 'Satin Swan ad: a dark shampoo bottle with a gold cap among white jasmine flowers and red satin, under the headline Three ways to catch the light.' },
      { file: 'satin-swan-ad-02', label: 'A ribbon of gold.', focus: 0, alt: 'Satin Swan ad: a close-up of the gold cap, under the headline A ribbon of gold.' },
      { file: 'satin-swan-ad-03', label: 'A glint on the folds.', focus: 0, alt: 'Satin Swan ad: a dark shampoo sachet with jasmine flowers, under the headline A glint on the folds.' },
      { file: 'satin-swan-ad-04', label: 'A soft wash of light.', focus: 0, alt: 'Satin Swan ad: a cream and plum soap box on a round stand, under the headline A soft wash of light.' },
    ],
  },
  {
    slug: 'golden-coop', title: 'Golden Coop', cover: 'golden-coop-ad-09',
    images: [
      { file: 'golden-coop-ad-01', label: 'Hear that crunch?', focus: 30, alt: 'Golden Coop ad: crispy chicken and rice on a plate under the headline Hear that crunch?' },
      { file: 'golden-coop-ad-02', label: 'Sulit Meal', focus: 30, alt: 'Golden Coop ad: chicken, rice, fries and an iced drink beside a ₱99 badge, under the headline Sulit Meal.' },
      { file: 'golden-coop-ad-03', label: 'Pull up a chair.', focus: 35, alt: 'Golden Coop ad: three people share Sunday lunch at a home table, under the headline Pull up a chair.' },
      { file: 'golden-coop-ad-04', label: 'Share the crunch.', focus: 35, alt: 'Golden Coop ad: three friends laugh behind a bucket of fried chicken, under the headline Share the crunch.' },
      { file: 'golden-coop-ad-05', label: 'Meet Kiko!', focus: 30, alt: 'Golden Coop ad: Kiko, a rooster drawn in teal and orange, says “I saved you a seat!” under the headline “Meet Kiko!”' },
      { file: 'golden-coop-ad-06', label: 'Payday pair', focus: 30, alt: 'Golden Coop ad: two Sulit Meals at ₱99 each and a ₱198 badge, under the headline Payday pair and the line Treat a friend every 15th and 30th.' },
      { file: 'golden-coop-ad-07', label: 'Dinner at your door.', focus: 35, alt: 'Golden Coop ad: a phone shows one Sulit Meal in a delivery cart with a ₱99 subtotal, beside the headline Dinner at your door.' },
      { file: 'golden-coop-ad-08', label: 'Spicy Garlic', focus: 35, alt: 'Golden Coop ad: chicken topped with toasted garlic and chili, under a New on the menu tag and the headline Spicy Garlic.' },
      { file: 'golden-coop-ad-09', label: 'Noche Buena', focus: 35, alt: 'Golden Coop ad: a bucket piled with fried chicken and a ₱599 badge, under the headline Noche Buena, 8-piece family bucket.' },
      { file: 'golden-coop-ad-10', label: 'That first bite? Ang sarap!', focus: 35, alt: 'Golden Coop ad: a smiling woman in a round portrait above the quote “That first bite? Ang sarap!” It is signed Mia.' },
    ],
  },
  {
    slug: 'wingtill', title: 'Wingtill', cover: 'wingtill-ad-01',
    images: [
      { file: 'wingtill-ad-01', label: 'Send in 3 taps', focus: 30, alt: 'Wingtill ad: a phone confirms PHP 350.00 sent to Mama, beside the headline Send in 3 taps and the steps Select, Review, Send.' },
      { file: 'wingtill-ad-02', label: 'Pay bills early.', focus: 30, alt: 'Wingtill ad: a phone shows a PHP 480 water bill paid on the 12th, due the 15th, beside the headline Pay bills early.' },
      { file: 'wingtill-ad-03', label: 'For Nanay', focus: 35, alt: 'Wingtill ad: two women hug under the headline For Nanay. A card below them reads To Nanay, PHP 3,000.' },
      { file: 'wingtill-ad-04', label: 'At the palengke', focus: 35, alt: 'Wingtill ad: a market vendor smiles beside a Wingtill QR stand, under the headline At the palengke.' },
      { file: 'wingtill-ad-05', label: 'Save for a camera', focus: 30, alt: 'Wingtill ad: a vintage camera above a savings bar at PHP 3,000 of PHP 5,000, under the headline Save for a camera.' },
      { file: 'wingtill-ad-06', label: 'Sure it’s them?', focus: 30, alt: 'Wingtill ad: a phone shows a Check first screen for a transfer to Nico, beside the headline “Sure it’s them?” and a scam check tip.' },
      { file: 'wingtill-ad-07', label: '10% back', focus: 30, alt: 'Wingtill ad: a QR stand beside Spend PHP 200 and Cashback PHP 20, under the headline 10% back.' },
      { file: 'wingtill-ad-08', label: 'Split the bill', focus: 30, alt: 'Wingtill ad: three pizzas beside a PHP 900 bill split into three shares of PHP 300, under the headline Split the bill.' },
      { file: 'wingtill-ad-09', label: 'Allowance day', focus: 30, alt: 'Wingtill ad: a Wingtill debit card and a PHP 350 college allowance confirmation, under the headline Allowance day.' },
      { file: 'wingtill-ad-10', label: 'No more pila', focus: 30, alt: 'Wingtill ad: a billboard reading Check the name before you send, under the headline No more pila.' },
    ],
  },
  {
    slug: 'cozy-bowl', title: 'Cozy Bowl', cover: 'cozy-bowl-ad-01',
    images: [
      { file: 'cozy-bowl-ad-01', label: 'Mami weather', focus: 30, alt: 'Cozy Bowl ad: a bowl of garlic mami by a rainy window beside a pack, under the headline Mami weather.' },
      { file: 'cozy-bowl-ad-02', label: 'Mami or pancit?', focus: 30, alt: 'Cozy Bowl ad: four packs, Garlic Mami, Ginger Mami, Toasted Pancit and Mushroom Pancit, under the headline Mami or pancit?' },
      { file: 'cozy-bowl-ad-03', label: 'Just around the corner', focus: 30, alt: 'Cozy Bowl ad: four packs on a store shelf above a Cozy Bowl shelf strip, under the headline Just around the corner.' },
      { file: 'cozy-bowl-ad-04', label: 'One more chapter?', focus: 35, alt: 'Cozy Bowl ad: a Garlic Mami cup beside an open book in warm light, under the headline One more chapter?' },
      { file: 'cozy-bowl-ad-05', label: 'Make it your own', focus: 35, alt: 'Cozy Bowl ad: noodles topped with boiled egg halves and malunggay leaves, under the headline Make it your own.' },
      { file: 'cozy-bowl-ad-06', label: 'Lasang bahay', focus: 40, alt: 'Cozy Bowl ad: a bowl of mami by a rain-streaked window, beside the headline Lasang bahay and the line Tastes like home, in just 3 minutes.' },
      { file: 'cozy-bowl-ad-07', label: 'Buy 5. Get 1 free.', focus: 35, alt: 'Cozy Bowl ad: five packs plus one free pack, under the headline Buy 5. Get 1 free.' },
      { file: 'cozy-bowl-ad-08', label: 'Kumusta ka?', focus: 40, alt: 'Cozy Bowl ad: a Garlic Mami cup against a rainy window under the words Kumusta ka?' },
      { file: 'cozy-bowl-ad-09', label: 'A box full of home', focus: 35, alt: 'Cozy Bowl ad: a shipping carton of 24 assorted packs, under the headline A box full of home.' },
      { file: 'cozy-bowl-ad-10', label: 'Mami in 3 minutes', focus: 35, alt: 'Cozy Bowl ad: a bowl of mami with egg inside a kitchen-timer ring, under the headline Mami in 3 minutes.' },
    ],
  },
  {
    slug: 'palmlull', title: 'Palmlull', cover: 'palmlull-ad-01',
    images: [
      { file: 'palmlull-ad-01', label: 'City Shade', focus: 25, alt: 'Palmlull ad: a man in a black tee stands by a concrete wall. Below him are the words Lookbook 01, City Shade, Sa lilim ng Maynila.' },
      { file: 'palmlull-ad-02', label: '3 tees for ₱999', focus: 35, alt: 'Palmlull ad: three black tees with orange cut-hem prints, under the headline 3 tees for ₱999.' },
      { file: 'palmlull-ad-03', label: 'Mira', focus: 30, alt: 'Palmlull ad: a smiling woman in a black crew tee beside the words City Basics, Mira, in the black crew tee.' },
      { file: 'palmlull-ad-04', label: 'Manila afternoons', focus: 35, alt: 'Palmlull ad: a man in an oversized black tee beside the tee’s back print, under the headline Manila afternoons.' },
      { file: 'palmlull-ad-05', label: 'Rain shell', focus: 25, alt: 'Palmlull ad: a woman in a black hooded rain shell by a concrete wall, above the words Outerwear, Rain shell.' },
      { file: 'palmlull-ad-06', label: 'First day fit', focus: 40, alt: 'Palmlull ad: a washed black tee laid flat with a backpack and a notebook, under the headline First day fit.' },
      { file: 'palmlull-ad-07', label: 'Pasko na.', focus: 40, alt: 'Palmlull ad: a gift box and a kraft Palmlull bag beside “Pasko na.” The line below reads “Tees, boxed and ready to give.”' },
      { file: 'palmlull-ad-08', label: 'Shaped by Manila', focus: 40, alt: 'Palmlull ad: close-ups of black fabric with an orange cut-hem print, under the headline Shaped by Manila.' },
      { file: 'palmlull-ad-09', label: 'Drops online in 24 hours', focus: 30, alt: 'Palmlull ad: a woman in a black tee beside a Palmlull hang tag, above the line Drops online in 24 hours.' },
      { file: 'palmlull-ad-10', label: 'Now open', focus: 40, alt: 'Palmlull ad: a lit Palmlull sign over a store entrance, under the headline Now open and the line City Shade is here.' },
    ],
  },
  {
    slug: 'fizzwren', title: 'Fizzwren', cover: 'fizzwren-ad-02',
    images: [
      { file: 'fizzwren-ad-01', label: 'A little bird told me.', focus: 35, alt: 'Fizzwren ad: a lime-green calamansi can beaded with condensation under the headline “A little bird told me.” A sticker reads “Serve cold.”' },
      { file: 'fizzwren-ad-02', label: 'Calamansi, mango or pomelo?', focus: 45, alt: 'Fizzwren ad: calamansi, mango and pomelo cans side by side under the headline Calamansi, mango or pomelo?' },
      { file: 'fizzwren-ad-03', label: 'Hear that?', focus: 50, alt: 'Fizzwren ad: a close-up of an opened can, its pull tab raised and bubbles rising, under the headline Hear that?' },
      { file: 'fizzwren-ad-04', label: 'Calamansi on ice.', focus: 45, alt: 'Fizzwren ad: a calamansi can falling between clear ice cubes on violet, under the headline Calamansi on ice.' },
      { file: 'fizzwren-ad-06', label: 'Tiny bird. Big bubbles.', focus: 45, alt: 'Fizzwren ad: an orange mango can beside the wren mark, between the words Tiny bird. Big bubbles.' },
      { file: 'fizzwren-ad-08', label: 'Merienda na.', focus: 50, alt: 'Fizzwren ad: a mango can beside two pandesal on a plate and a clock at three, under the headline Merienda na.' },
      { file: 'fizzwren-ad-10', label: 'Meet pomelo.', focus: 40, alt: 'Fizzwren ad: a pink pomelo can with lime slices and a New flavour badge, above the words Meet pomelo.' },
    ],
  },
]

const toImage = ({ file, label, focus, alt }: GalleryEntry): GalleryImage => {
  const source = sources[`/src/assets/gallery/${file}.jpg`]
  if (!source) throw new Error(`Gallery: missing src/assets/gallery/${file}.jpg — rerun the local import`)
  if (!alt.trim() || !label.trim() || focus < 0 || focus > 100) throw new Error(`Gallery: ${file} needs alt text, a label and a 0–100 focus`)
  return { source, file, alt, label, focus }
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
