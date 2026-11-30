import type { ImageMetadata } from 'astro'
import { WORK_PAGE } from './portfolio'

// Preserve the unused legacy viewer's public contract without importing artwork.
export interface Artwork {
  image: ImageMetadata
  alt: string
  caption?: string
}

export interface CreativeAlbum {
  slug: string
  title: string
  description: string
  published: boolean
  cover: Artwork & { position?: string }
  images: Artwork[]
}

// Navigation and recovery copy; selected media live in work-artwork.ts.
export const CREATIVE_WORK = {
  href: '/creative-work',
  title: 'Work',
  metaTitle: WORK_PAGE.metaTitle,
  description: WORK_PAGE.description,
  intro: WORK_PAGE.intro,
  empty: 'No work images are currently displayed.',
  back: 'View Current Work',
  album: 'album',
  albums: 'albums',
  image: 'image',
  images: 'images',
  viewer: 'Artwork viewer',
  previous: 'Previous image',
  next: 'Next image',
  thumbnails: 'Choose an image',
  showImage: 'Show image {current} of {total}',
  imageStatus: 'Image {current} of {total}',
  imageError: 'This image did not load. Try reloading the page.',
} as const

/** Keep assets on disk, but never pull the former images into the active site. */
export const ALBUMS: CreativeAlbum[] = []

export function publishedAlbums(albums: CreativeAlbum[]): CreativeAlbum[] {
  const published = albums.filter((album) => album.published)
  const slugs = new Set<string>()
  for (const album of published) {
    const fail = (message: string): never => {
      throw new Error('Creative Work (' + album.slug + '): ' + message)
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(album.slug)) fail('use a lowercase, URL-safe slug.')
    if (slugs.has(album.slug)) fail('duplicate slug; each published album needs a unique URL.')
    slugs.add(album.slug)
    if (!album.title.trim() || !album.description.trim()) fail('title and description are required.')
    if (!album.images.length) fail('at least one image is required.')
    for (const artwork of [album.cover, ...album.images]) {
      if (!artwork?.image?.src || !artwork.image.width || !artwork.image.height || !artwork.alt?.trim()) {
        fail('cover and images need a local image import and descriptive alternative text.')
      }
    }
  }
  return published
}

export const PUBLISHED_ALBUMS = publishedAlbums(ALBUMS)

/** Shared link to the current selected work. */
export const WORK_CTA = { label: 'View My Work', href: CREATIVE_WORK.href } as const

/** Preserve former inbound URLs as explicit noindex notices, never galleries. */
export const WITHDRAWN_ALBUMS = [
  { slug: 'footwear-study-01', title: 'Footwear Study 01' },
  { slug: 'footwear-study-02', title: 'Footwear Study 02' },
  { slug: 'footwear-study-03', title: 'Footwear Study 03' },
] as const

export const WITHDRAWN_WORK = {
  eyebrow: 'Portfolio Archive',
  description: 'This project is no longer part of my public portfolio.',
  note: 'Explore my latest selection of 3D product visuals, advertising creative and motion design.',
} as const
