/** AUTHORED 2026-11-13: personal portfolio; factual positioning from the supplied resume. */
import { ABOUT_PAGE, HOME_PAGE } from './portfolio'
import { CREATIVE_WORK, WORK_CTA } from './creative-work'

// Legacy booking configuration stays in its import-free leaf.
export { CALENDLY_URL, BOOKING_HREF } from './booking'

export const SITE_URL = 'https://geraldjove.com'
export const SITE_NAME = 'Gerald Jove'

// Retained for legacy service components; not displayed on the portfolio.
export const AVAILABILITY = {
  long: 'Booking January 2027 projects now. Limited project capacity available.',
  short: 'Booking January 2027 projects now.',
} as const

export const PRIMARY_CTA = WORK_CTA
export const NAV_CTA = { label: 'Let’s Talk', href: '/contact' } as const

// The curated placeholder collection is useful before final media is selected.
const workLinks = [{ label: CREATIVE_WORK.title, href: CREATIVE_WORK.href }]

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  ...workLinks,
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const

export const FOOTER = {
  role: '3D Artist & Creative Technologist',
  tagline: 'Creating product visuals, advertising and motion design for brands and creative teams.',
  columns: [
    { heading: 'Explore', links: NAV_LINKS.filter(link => link.href !== '/contact') },
    { heading: 'Get in Touch', links: [
      { label: 'Contact', href: '/contact' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/geraldjove' },
      { label: 'ArtStation', href: 'https://www.artstation.com/geraldjove' },
    ] },
  ],
  legal: '© 2026 Gerald Jove. All rights reserved.',
  location: 'Caloocan City, Philippines · UTC+8',
  newsletterStatus: 'This newsletter isn’t taking sign-ups right now.',
  newsletter: {
    lead: 'Shot notes',
    rest: ' from Gerald',
    blurb: 'A look at the light, angle or edit behind a shot.',
    placeholder: 'yourname@email.com',
    submit: 'Subscribe',
    // The backend uses double opt-in. Submission is not a completed subscription.
    success: 'Check your inbox. Click the link in the email to join.',
    error: 'Try again in a moment.',
  },
} as const

// Keep the newsletter hidden while sign-ups are closed.
export const NEWSLETTER_ENDPOINT: string | null = null
export const NEWSLETTER_VISIBLE = false

export const SERVICES_TRANSITION = {
  "eyebrow": "Creative services",
  "title": "See what I can create.",
  "intro": "From product renders to animation, I create visuals from the ground up for brands and creative teams.",
  "offerings": [
    {
      "name": "3D Product Visualization",
      "description": "Realistic product renders, from the first model to the final image.",
      "label": "View 3D Work",
      "category": "product-cgi",
      "href": "/creative-work/projects/the-product-lineup",
      "id": "3d-product-visuals"
    },
    {
      "name": "Advertising Creative",
      "description": "Product-focused visuals built for campaigns and digital ads.",
      "label": "View Ads",
      "category": "campaign-creative",
      "href": "/creative-work/projects/two-flavors-two-moods",
      "id": "managed-ad-creative"
    },
    {
      "name": "Product Animation & Motion Design",
      "description": "Product reveals, motion and visual storytelling.",
      "label": "Watch Reel",
      "category": "motion",
      "href": "/creative-work#motion",
      "id": "product-animation"
    },
    {
      "name": "Creative Direction & Production Support",
      "description": "Visual concepts, creative feedback and smarter production workflows.",
      "label": "View Work",
      "category": "character-design",
      "href": "/creative-work",
      "id": "creative-automation-systems"
    }
  ],
  "processHeading": "How we’ll work together",
  "steps": [
    {
      "title": "Understand the idea",
      "body": "We start with your product, audience and what you want the visuals to achieve."
    },
    {
      "title": "Find the direction",
      "body": "I explore visual ideas that fit your brand and the needs of the project."
    },
    {
      "title": "Bring it to life",
      "body": "I create the visuals, refine the details and use your feedback to guide the work."
    },
    {
      "title": "Prepare for delivery",
      "body": "The final assets are prepared for the agreed formats and platforms."
    }
  ],
  "contactTitle": "Let’s make something worth looking at.",
  "contactBody": "Have a project in mind? Tell me what you’re working on."
} as const

export const META = {
  home: {
    title: HOME_PAGE.metaTitle,
    description: HOME_PAGE.description,
  },
  services: {
    title: '3D Product Rendering, Advertising & Animation — Gerald Jove',
    description: '3D product rendering, digital advertising, product animation and creative production support for brands and agencies.',
  },
  about: {
    title: ABOUT_PAGE.metaTitle,
    description: ABOUT_PAGE.description,
  },
  contact: {
    title: 'Let’s Work Together — Gerald Jove',
    description: 'Get in touch with Gerald Jove about your next 3D product visualization, advertising campaign, animation or creative opportunity.',
  },
  thankYou: {
    title: 'Thanks for Reaching Out — Gerald Jove',
    description: 'Your message has been sent. I’ll read through your details and get back to you by email. In the meantime, feel free to explore more of my creative work.',
  },
  notFound: {
    title: 'Page Not Found — Gerald Jove',
    description: 'Find your way back to Gerald Jove’s portfolio or contact him about your next project.',
  },
} as const

export const OG_DEFAULTS = META.home

export const NOT_FOUND = {
  eyebrow: '404 — Page not found',
  heading: 'Well, that’s out of frame.',
  body: 'The page you’re looking for may have moved or no longer exists. You can still explore my portfolio or get in touch about your next project.',
  homeLabel: 'Back to Home',
} as const
