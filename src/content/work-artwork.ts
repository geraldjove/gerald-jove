/**
 * Work media: Vicion Multimedia Production studies (Gerald's studio), December 2026.
 *
 * Replaced the agency stills, gallery and reel on 2026-12-18 at Gerald's request
 * ("remove all current client imagery … add [our Vicion works]"). Every brand here was
 * created by the studio; none is a client. Files are web-size derivatives made by the
 * local, gitignored importer (docs/2026-12-18-vicion-portfolio/import-vicion.py), which
 * records each source hash. Full-size masters, stock files and F: paths never enter
 * this public repository.
 */
import { getImage } from 'astro:assets'

export interface WorkImage {
  source: ImageMetadata
  alt: string
}
export type StudyArtwork = Readonly<Record<string, readonly (readonly WorkImage[])[]>>
/** A self-hosted film: user-started, captioned, described for screen readers. */
export interface ReelAsset {
  id: string
  label: string
  src: string
  poster: string
  posterAlt: string
  captions: string
  summary: string
}

/** Width ÷ height, so a layout can size each image at its own ratio. */
export const aspect = ({ source }: WorkImage) => source.width / source.height
/** srcset candidates: each slot's largest display width needs a file at least
 *  twice as wide for a 2x screen. Capped at the source; never upscaled. */
export const widthsFor = ({ source }: WorkImage) =>
  source.height > source.width ? [360, 720, source.width] : [480, 800, 1200, Math.min(1600, source.width)]
/** The full-size file an image opens when clicked. */
export const fullSizeUrl = async ({ source }: WorkImage) =>
  (await getImage({ src: source, width: Math.min(1600, source.width), format: 'webp', quality: 88 })).src

import goldenCoopFilm from '@/assets/film/golden-coop-film.mp4?url'
import goldenCoopPoster from '@/assets/film/golden-coop-film-poster.webp?url'
import goldenCoopCaptions from '@/assets/film/golden-coop-film.en.vtt?url'
import wingtillFilm from '@/assets/film/wingtill-film.mp4?url'
import wingtillPoster from '@/assets/film/wingtill-film-poster.webp?url'
import wingtillCaptions from '@/assets/film/wingtill-film.en.vtt?url'

export const films = {
  'golden-coop': {
    id: 'golden-coop-film',
    label: 'Golden Coop: Sulit Meal film',
    src: goldenCoopFilm,
    poster: goldenCoopPoster,
    posterAlt: 'Golden Coop film: crispy chicken and rice on an orange background under the words Hear that crunch?',
    captions: goldenCoopCaptions,
    summary: 'A 30-second film with voice-over. Crispy chicken and rice sit on an orange background under the words Hear that crunch? Labels point out the rice, chicken, fries and drink of the Sulit Meal, then its price, ₱99. Kiko the rooster says, I saved you a seat. A family shares Sunday lunch under the line Pull up a chair. Dine in, pick up and delivery appear beside a phone. The film ends on the Sulit Meal and the button Get the Sulit Meal.',
  },
  wingtill: {
    id: 'wingtill-film',
    label: 'Wingtill: Send in 3 taps film',
    src: wingtillFilm,
    poster: wingtillPoster,
    posterAlt: 'Wingtill film: the words Send in 3 taps on a deep violet background.',
    captions: wingtillCaptions,
    summary: 'A 30-second film with voice-over on a deep violet background. The words Send in 3 taps appear beside a phone. The three steps follow on screen: select Nanay, review the name and amount, PHP 3,000, then send. Two women hug under the line For Nanay. A water bill is paid on the 12th, three days before it is due. Five features appear as icons: send money, pay bills, pay by QR, split the bill and save for a goal. The film ends on Get Wingtill and the line Check the name before you send.',
  },
} as const satisfies Record<string, ReelAsset>

/** Home and the top of Work show one film; Work's motion section shows both. */
export const reel: ReelAsset = films['golden-coop']

import goldenCoopMockup1 from '@/assets/work/golden-coop-mockup-1.jpg'
import goldenCoopMockup2 from '@/assets/work/golden-coop-mockup-2.jpg'
import goldenCoopMockup3 from '@/assets/work/golden-coop-mockup-3.jpg'
import goldenCoopMockup4 from '@/assets/work/golden-coop-mockup-4.jpg'
import goldenCoopDesktop from '@/assets/work/golden-coop-site-desktop.jpg'
import goldenCoopMobile from '@/assets/work/golden-coop-site-mobile.jpg'
import goldenCoopAd1 from '@/assets/gallery/golden-coop-ad-01.jpg'
import goldenCoopAd5 from '@/assets/gallery/golden-coop-ad-05.jpg'
import wingtillMockup1 from '@/assets/work/wingtill-mockup-1.jpg'
import wingtillMockup2 from '@/assets/work/wingtill-mockup-2.jpg'
import wingtillMockup3 from '@/assets/work/wingtill-mockup-3.jpg'
import wingtillMockup4 from '@/assets/work/wingtill-mockup-4.jpg'
import wingtillDesktop from '@/assets/work/wingtill-site-desktop.jpg'
import wingtillMobile from '@/assets/work/wingtill-site-mobile.jpg'
import wingtillAd1 from '@/assets/gallery/wingtill-ad-01.jpg'
import wingtillAd3 from '@/assets/gallery/wingtill-ad-03.jpg'
import cozyBowlMockup1 from '@/assets/work/cozy-bowl-mockup-1.jpg'
import cozyBowlMockup2 from '@/assets/work/cozy-bowl-mockup-2.jpg'
import cozyBowlMockup3 from '@/assets/work/cozy-bowl-mockup-3.jpg'
import cozyBowlMockup4 from '@/assets/work/cozy-bowl-mockup-4.jpg'
import cozyBowlAd1 from '@/assets/gallery/cozy-bowl-ad-01.jpg'
import cozyBowlAd9 from '@/assets/gallery/cozy-bowl-ad-09.jpg'
import palmlullMockup1 from '@/assets/work/palmlull-mockup-1.jpg'
import palmlullMockup2 from '@/assets/work/palmlull-mockup-2.jpg'
import palmlullMockup3 from '@/assets/work/palmlull-mockup-3.jpg'
import palmlullMockup4 from '@/assets/work/palmlull-mockup-4.jpg'
import palmlullDesktop from '@/assets/work/palmlull-site-desktop.jpg'
import palmlullMobile from '@/assets/work/palmlull-site-mobile.jpg'
import palmlullAd1 from '@/assets/gallery/palmlull-ad-01.jpg'
import palmlullAd8 from '@/assets/gallery/palmlull-ad-08.jpg'
import fizzwrenRender from '@/assets/work/fizzwren-render.jpg'
import fizzwrenWire from '@/assets/work/fizzwren-wire.jpg'
import fizzwrenWide from '@/assets/work/fizzwren-ad-wide.jpg'
import fizzwrenAd1 from '@/assets/gallery/fizzwren-ad-01.jpg'
import fizzwrenAd6 from '@/assets/gallery/fizzwren-ad-06.jpg'

/**
 * Rows of frames per study. The first frame of each brand is landscape: Home's
 * project stage and the share image crop it wide. Site shots are the first
 * screen of each approved home-page design, desktop then phone.
 */
export const artwork: StudyArtwork = {
  'golden-coop': [
    [{ source: goldenCoopMockup4, alt: 'A Golden Coop pickup counter in teal and timber, with a round Kiko sign above the menu boards.' }],
    [{ source: goldenCoopAd1, alt: 'Golden Coop ad: a piece of crispy chicken and a mound of rice under the headline Hear that crunch?' }, { source: goldenCoopAd5, alt: 'Golden Coop ad: Kiko the rooster chef says I saved you a seat! under the headline Meet Kiko!' }],
    [{ source: goldenCoopMockup2, alt: 'Golden Coop takeaway set in teal and orange: a paper bag, a meal box, a cup and a carton of fries.' }, { source: goldenCoopMockup3, alt: 'A teal Golden Coop polo and cap with orange trim on a mannequin at the pickup counter.' }],
    [{ source: goldenCoopMockup1, alt: 'A dark Golden Coop sign with the Kiko mark, mounted on timber above a shop awning.' }],
    [{ source: goldenCoopDesktop, alt: 'Golden Coop ordering site on desktop: Noche Buena, bucket ready, an eight-piece bucket for ₱599 and a delivery address bar.' }, { source: goldenCoopMobile, alt: 'The same Golden Coop home page on a phone, with the holiday bucket above the delivery and pick-up switch.' }],
  ],
  wingtill: [
    [{ source: wingtillMockup4, alt: 'A Wingtill billboard against a blue sky reads Check the name before you send.' }],
    [{ source: wingtillAd1, alt: 'Wingtill ad: a phone shows PHP 350.00 sent to Mama under the headline Send in 3 taps.' }, { source: wingtillAd3, alt: 'Wingtill ad: two women hug beside a card reading To Nanay, PHP 3,000, under the headline For Nanay.' }],
    [{ source: wingtillMockup1, alt: 'Five Wingtill app screens in a row, from choosing a contact to the final Sent confirmation.' }, { source: wingtillMockup2, alt: 'A violet Wingtill QR stand on a wooden base, labelled Bayad dito and Tindahan ni Lia.' }],
    [{ source: wingtillMockup3, alt: 'A violet Wingtill debit card with a lime paper-plane mark, shown with the lime back of a card.' }],
    [{ source: wingtillDesktop, alt: 'Wingtill landing page on desktop: Send in 3 taps beside a phone showing a completed PHP 350.00 transfer.' }, { source: wingtillMobile, alt: 'The same Wingtill landing page on a phone, with the transfer confirmation below the headline.' }],
  ],
  'cozy-bowl': [
    [{ source: cozyBowlMockup4, alt: 'A Cozy Bowl shipping carton for instant noodles, printed with the green logo and Umuulan na. Mami tayo.' }],
    [{ source: cozyBowlAd1, alt: 'Cozy Bowl ad: a bowl of garlic mami by a rainy window, next to a pack, under the headline Mami weather.' }, { source: cozyBowlAd9, alt: 'Cozy Bowl ad: a shipping carton of 24 assorted packs under the headline A box full of home.' }],
    [{ source: cozyBowlMockup2, alt: 'A Cozy Bowl Garlic Mami cup in cream and green, with a gold rim and the line A little taste of home.' }, { source: cozyBowlMockup1, alt: 'Four Cozy Bowl packs on white: Garlic Mami, Ginger Mami, Toasted Pancit and Mushroom Pancit.' }],
    [{ source: cozyBowlMockup3, alt: 'A long Cozy Bowl shelf strip in green, with the logo and Umuulan na. Mami tayo.' }],
  ],
  palmlull: [
    [{ source: palmlullMockup4, alt: 'A dark Palmlull storefront at night with the wordmark lit in white above the entrance.' }],
    [{ source: palmlullAd1, alt: 'Palmlull ad: a man in a black tee leans on a concrete wall under the words Lookbook 01, City Shade, Sa lilim ng Maynila.' }, { source: palmlullAd8, alt: 'Palmlull ad: close-ups of black fabric with an orange cut-hem print, under the headline Shaped by Manila.' }],
    [{ source: palmlullMockup3, alt: 'A washed black Palmlull tee with the wordmark and an orange cut-hem bar across the chest.' }, { source: palmlullMockup2, alt: 'A kraft Palmlull shopping bag in a shaft of light, printed with Manila in the shade.' }],
    [{ source: palmlullMockup1, alt: 'A Palmlull hang tag on a bead chain and a woven label reading City Shade 01 on dark denim.' }],
    [{ source: palmlullDesktop, alt: 'Palmlull storefront on desktop: a model in a black tee beside the City Shade banner and its two buttons.' }, { source: palmlullMobile, alt: 'The same Palmlull home page on a phone, with the model above the City Shade banner.' }],
  ],
  fizzwren: [
    [{ source: fizzwrenRender, alt: 'A lime-green Fizzwren calamansi sparkling water can tilted between clear ice cubes on black.' }, { source: fizzwrenWire, alt: 'The same Fizzwren can and ice cubes shown as a 3D wireframe.' }],
    [{ source: fizzwrenAd1, alt: 'Fizzwren ad: a lime-green calamansi can beaded with condensation, under the headline A little bird told me. and a Serve cold sticker.' }, { source: fizzwrenAd6, alt: 'Fizzwren ad: an orange mango can beside the wren mark, between the words Tiny bird. Big bubbles.' }],
    [{ source: fizzwrenWide, alt: 'Fizzwren wide banner: a pink pomelo can with lime slices and a New flavour badge, beside the words Meet pomelo.' }],
  ],
}

/** Capabilities cards: the Blender render for 3D, two feed ads for advertising. */
export const serviceFrames: Readonly<Record<string, readonly WorkImage[]>> = {
  fizzwren: artwork.fizzwren[0],
  'golden-coop': artwork['golden-coop'][1],
}
