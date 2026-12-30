/** AUTHORED 2026-11-13: personal portfolio; factual positioning from the supplied resume. */
import { ABOUT_PAGE, HOME_PAGE, PORTFOLIO_LINKS } from './portfolio'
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
// Retained for legacy components; the nav no longer shows a call-to-action pill.
export const NAV_CTA = { label: 'Let’s Talk', href: '/contact' } as const

export const SOCIAL_LINKS = {
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/geraldjove' },
  // Gerald's decision, 2026-12-10: keep the link; he is posting work there.
  artstation: { label: 'ArtStation', href: 'https://www.artstation.com/geraldjove' },
  // Gerald, 2026-12-31: "add the behance.net and artstation links in my portfolio and website".
  behance: { label: 'Behance', href: 'https://www.behance.net/gkbjove' },
} as const

/* Employer-first navigation (audit §6.1, 2026-12-10). The wordmark links Home;
   Capabilities (/services, noindex) moved to the footer. Motion and Tools are
   Home sections, not pages: there is one reel and one tool to show so far. */
export const NAV_LINKS = [
  { label: CREATIVE_WORK.title, href: CREATIVE_WORK.href },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'CV', href: PORTFOLIO_LINKS.cv.href },
] as const

export const FOOTER = {
  role: '3D Artist & Creative Technologist',
  tagline: 'Product visualization, motion design and tools for artists.',
  columns: [
    { heading: 'Explore', links: [
      { label: CREATIVE_WORK.title, href: CREATIVE_WORK.href },
      { label: 'Motion', href: '/creative-work#motion' },
      { label: 'Tools', href: '/about#creative-technology' },
      { label: 'About', href: '/about' },
      { label: 'Capabilities', href: '/services' },
    ] },
    { heading: 'Get in Touch', links: [
      { label: 'CV', href: PORTFOLIO_LINKS.cv.href },
      { label: 'Contact', href: '/contact' },
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.artstation,
      SOCIAL_LINKS.behance,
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
  "eyebrow": "Capabilities",
  "title": "I model products and direct ads.",
  "intro": "I work alongside artists on lighting and motion. I also direct AI-assisted production and build tools for the team. The examples here are my studio’s own brands.",
  "offerings": [
    {
      "name": "3D Product Visualization",
      "description": "I modeled the Fizzwren can. Compare its wireframe with the finished render.",
      "label": "View 3D Work",
      "category": "fizzwren",
      "href": "/creative-work/projects/fizzwren",
      "id": "3d-product-visuals"
    },
    {
      "name": "Advertising Creative",
      "description": "Golden Coop’s rooster greets you at the counter and in the ads.",
      "label": "View Ads",
      "category": "golden-coop",
      "href": "/creative-work/gallery/golden-coop",
      "id": "managed-ad-creative"
    },
    {
      "name": "Motion Design",
      "description": "In Golden Coop’s film, labels appear one by one around the meal before Kiko invites you to lunch.",
      "label": "Watch the Films",
      "category": "motion",
      "href": "/creative-work#motion",
      "id": "product-animation"
    },
    {
      "name": "Creative Technology & Automation",
      "description": "I built Radial Carousel with AI-assisted development. Editors can adjust spacing and motion in one panel.",
      "label": "How it works",
      "category": "creative-technology",
      "href": "/about#creative-technology",
      "id": "creative-automation-systems"
    }
  ],
  "processHeading": "How we’ll work together",
  "steps": [
    {
      "title": "Read the brief",
      "body": "We agree on who will see the work and what they should notice about the product."
    },
    {
      "title": "Plan the shots",
      "body": "I explore scenes with AI tools and brief the artists on framing and lighting."
    },
    {
      "title": "Review the drafts",
      "body": "I check the packaging and colors against your references. I turn feedback into edits for the team."
    },
    {
      "title": "Prepare for delivery",
      "body": "I adapt the same scene for still ads, short videos and social posts."
    }
  ],
  "contactTitle": "Hiring for a creative role?",
  "contactBody": "Tell me about your team and what I’d work on first."
} as const

export const META = {
  home: {
    title: HOME_PAGE.metaTitle,
    description: HOME_PAGE.description,
  },
  services: {
    title: '3D Product Rendering, Advertising & Animation — Gerald Jove',
    description: 'Gerald Jove models products in 3D and directs AI-assisted ads and films. He builds tools for artists in Maya and After Effects.',
  },
  about: {
    title: ABOUT_PAGE.metaTitle,
    description: ABOUT_PAGE.description,
  },
  contact: {
    // Employer redesign 2026-12-10: reuses the nav label and the approved Contact head and lede.
    title: 'Contact — Gerald Jove',
    description: 'Contact Gerald Jove about a remote 3D artist role, a product campaign or tools for your creative team. Based in the Philippines (UTC+8).',
  },
  thankYou: {
    title: 'Thanks for Reaching Out — Gerald Jove',
    description: 'Your message has been sent. I’ll reply by email.',
  },
  notFound: {
    title: 'Page Not Found — Gerald Jove',
    description: 'Return to Gerald Jove’s homepage or browse his 3D product work and films.',
  },
} as const

export const OG_DEFAULTS = META.home

export const NOT_FOUND = {
  eyebrow: '404 — Page not found',
  heading: 'Well, that’s out of frame.',
  body: 'This link may be out of date. Go back to the homepage or browse my current work.',
  homeLabel: 'Back to Home',
} as const
