/**
 * AUTHORED 2026-11-13: public-facing adaptations of the supplied November 2026
 * portfolio and master resume. UI labels and anonymous category descriptions
 * are authored, not quotations. Do not add private source documents, phone
 * numbers, client identities, results, or availability claims here.
 * The one exception is HOME_PAGE.availability, which Gerald approved word for
 * word on 2026-12-10.
 *
 * 2026-12-18: Work, Gallery and the films now show Vicion Multimedia Production
 * studies (Gerald's studio), not agency work. Copy credits his recorded role,
 * creative direction; never claim hands-on production he did not do.
 *
 * 2026-12-31: Gerald wants the work shown as hands-on craft combined with AI-assisted
 * tools. AI-assisted production is now said openly on Home, Work, projects and Gallery.
 */
export const PROFILE = {
  name: 'Gerald Jove',
  role: '3D Artist & Creative Technologist',
  location: 'Caloocan City, Philippines · UTC+8',
} as const

export const PORTFOLIO_LINKS = {
  work: { label: 'View My Work', href: '/creative-work' },
  about: { label: 'About me', href: '/about' },
  contact: { label: 'Contact', href: '/contact' },
  /* Gerald's decision, 2026-12-10: a public CV built from the master résumé with
     phone and email removed (docs/2026-12-10-employer-redesign/build-public-cv.mjs,
     gitignored). The site shows no email address; the form is the contact route. */
  cv: { label: 'Download CV', href: '/gerald-jove-cv.pdf' },
} as const

/* Employer-facing edit. Keep the availability sentence and credits intact. */
export const HOME_PAGE = {
  lede: 'I help teams choose which product details to show. I brief artists, review drafts and build 3D scenes alongside them, combining hands-on 3D with AI-assisted production.',
  allProjects: 'All case studies',
  workJump: 'Selected work',
  reelJump: 'Brand film',
  moreWork: 'Websites for my studio’s brands',
  projectLink: 'View project',
  next: 'Next project',
  previous: 'Previous project',
  approach: 'How I work',
  approachTitle: 'Before anyone builds the scene, I ask what the viewer needs to see.',
  approachText: 'For Satin Swan, the light had to show what each package was made of. A narrow highlight follows the curve of the gold cap. Soft light falls across the paper soap box.',
  approachLink: 'How I work with artists',
  availability: 'Open to remote full-time roles from January 2027.',
  metaTitle: 'Gerald Jove — 3D Artist & Creative Technologist',
  description: 'Gerald Jove is a 3D artist and creative technologist in Metro Manila who combines hands-on 3D and creative direction with AI-assisted production.',
  /* Says on Home itself that these brands are not clients. */
  workTitle: 'Self-initiated case studies',
  workLink: 'All case studies',
  reelTitle: 'In motion',
  selectedReelIntro: 'Golden Coop’s 30-second film opens on crispy chicken and rice. Kiko the rooster invites you to lunch.',
  reelSummaryLabel: 'Read a scene guide',
  reelFallback: 'Open the video file',
  toolsTitle: 'Tools I build',
  toolsIntro: 'I use AI-assisted development to help artists with repetitive work in Maya and After Effects.',
  toolsCaseStudyLabel: 'How it works',
  closingTitle: 'What is your team working on?',
  aboutIntro: 'Tell me about the role, who I’d work with and the first project we’d tackle together.',
} as const

export const WORK_PAGE = {
  metaTitle: '3D Product Ads, Brand Identities & Films — Gerald Jove',
  description: 'Self-initiated case studies from Gerald Jove’s studio: brand identities, ads, 3D renders and films, combining hands-on 3D with AI-assisted production.',
  /* No eyebrow since 2026-12-10: the Case studies | Gallery switch (WORK_VIEWS) sits there. */
  title: 'Selected work',
  intro: 'I directed all nine projects at Vicion Multimedia Production. I modeled the packaging in 3D for Singalong Cola, High Kick, Loop Pop and Satin Swan.',
  /* Gerald, 2026-12-31: professional and positive, hands-on creative work plus AI-assisted
     tools. Same sentence as his portfolio PDF. "Self-initiated" stays, so employers do not
     read the studio's own brands as client work. */
  assetCredit: 'Self-initiated case studies from my studio, combining hands-on 3D and creative direction with AI-assisted production.',
  caseStudiesTitle: 'Case studies',
  moreTitle: 'Websites',
  enlargeLabel: 'View larger image',
  motionEyebrow: 'Motion Design',
  motionTitle: 'In motion',
  motionIntro: 'Golden Coop and Wingtill each have a 30-second film with voice-over and captions. The 11-second films for Singalong Cola and High Kick are silent.',
  contactTitle: HOME_PAGE.closingTitle,
  roleLabel: 'My role in this self-initiated study',
  toolsLabel: 'Made with',
  filmTitle: 'The film',
  siteLabel: 'Visit the live site',
  adsLabel: 'See all {count} ads',
} as const

/* Work → Gallery, 2026-12-10, at Gerald's request ("a portfolio gallery … like an
   artstation gallery … in the work tab"). "Gallery" is his word. The meta title
   and description are AUTHORED and await his review; everything else reuses
   approved Work copy. */
export const GALLERY_PAGE = {
  metaTitle: 'Ad Gallery — Gerald Jove',
  description: 'Social ads for nine original brands from Gerald Jove’s studio, including Blender product renders and AI-assisted production.',
  title: 'Gallery',
  assetCredit: WORK_PAGE.assetCredit,
  enlargeLabel: WORK_PAGE.enlargeLabel,
  close: 'Close',
  contactTitle: WORK_PAGE.contactTitle,
  /* Album pages (2026-12-10, "inside the gallery let's have albums"). AUTHORED:
     the back link mirrors the project pages' "← Back to Work"; the rest await review. */
  backLabel: '← Back to Gallery',
  albumCount: '{count} ads',
  moreAlbums: 'More albums',
  albumMetaTitle: '{album} — Ad Gallery | Gerald Jove',
  albumDescription: 'See {count} ads for {album}, an original brand from Gerald Jove’s studio. Creative direction with AI-assisted production.',
  /* The five brands whose products are Blender renders, so nobody reads them as AI-generated pictures. */
  renderedAlbums: ['singalong', 'high-kick', 'loop-pop', 'satin-swan', 'fizzwren'] as readonly string[],
  renderedDescription: 'See {count} ads for {album}, an original brand from Gerald Jove’s studio. Blender product renders with AI-assisted production.',
} as const

/** The switch at the top of both Work views. Replaces the "Work" eyebrow there. */
export const WORK_VIEWS = {
  label: 'Work views',
  links: [
    { id: 'case-studies', label: 'Case studies', href: '/creative-work' },
    { id: 'gallery', label: 'Gallery', href: '/creative-work/gallery' },
  ],
} as const
export type WorkView = (typeof WORK_VIEWS.links)[number]['id']

export interface PortfolioWorkCategory {
  id: string
  /** The eyebrow above a project: what the brand sells. */
  title: string
  kind: 'image' | 'video'
}

/**
 * Editorial order only: these numbers are not project counts or results.
 * Image entries are the Vicion Multimedia Production brand studies, newest first; each id
 * is also the project slug, the Work anchor and the gallery album slug.
 */
export const WORK_CATEGORIES: readonly PortfolioWorkCategory[] = [
  { id: 'singalong', title: 'Cola', kind: 'image' },
  { id: 'high-kick', title: 'Snack noodles', kind: 'image' },
  { id: 'loop-pop', title: 'Fruit soda', kind: 'image' },
  { id: 'satin-swan', title: 'Shampoo & soap', kind: 'image' },
  { id: 'golden-coop', title: 'Fried chicken & rice', kind: 'image' },
  { id: 'wingtill', title: 'Digital wallet', kind: 'image' },
  { id: 'cozy-bowl', title: 'Instant noodles', kind: 'image' },
  { id: 'palmlull', title: 'Streetwear', kind: 'image' },
  { id: 'fizzwren', title: 'Sparkling water', kind: 'image' },
  { id: 'motion', title: 'Motion Design', kind: 'video' },
]

export const MEDIA_COPY = {
  image: { label: 'Image placeholder', status: 'No image here yet', format: '4:3' },
  video: { label: 'Video placeholder', status: 'No video to play yet', format: '16:9' },
  reelNumber: 'REEL',
} as const

export const ABOUT_PAGE = {
  metaTitle: 'About Gerald Jove — 3D Artist & Creative Technologist',
  description: 'Gerald Jove has over eight years in 3D and multimedia production. He directs AI-assisted ads and builds tools for Maya and After Effects.',
  eyebrow: 'Gerald Jove / 3D Artist & Creative Technologist',
  title: 'I turn a brief into shots we can build.',
  lede: 'I’m Gerald, a 3D artist with over eight years in animation and multimedia production. Since February 2025, I’ve worked remotely with a US creative agency. When I brief another artist, I start with what the viewer needs to see. For Singalong Cola, one of my studio’s own brands, the drink had to look cold. So a close-up follows a drop of water down the can I modeled.',
  teamIntro: 'A note like “make it pop” leaves the artist guessing. I’d rather point to the reflection hiding the label, then work with the artist to find a better angle for the light.',
  experienceEyebrow: '01 / Experience',
  experienceTitle: 'Where I’ve worked',
  experienceIntro: 'My background spans character animation, product visualization and advertising. My current agency contract is part of my freelance practice.',
  capabilitiesEyebrow: '02 / Expertise',
  capabilitiesTitle: 'What I bring to the team',
  technicalEyebrow: 'Beyond the visuals',
  technicalTitle: 'I build tools, too.',
  technicalIntro: 'In After Effects, I wanted editors to be able to change a whole carousel without moving each layer by hand.',
  technicalExamples: 'I use AI-assisted development to build and test tools in Python, JavaScript and TypeScript. In Maya, my tools help artists duplicate a lighting rig or frame a product shot.',
  toolsEyebrow: '03 / My toolkit',
  toolsTitle: 'The tools behind my work',
  toolsIntro: 'I use these for production, review and AI-assisted development.',
  educationEyebrow: '04 / Education',
  educationTitle: 'Education and training',
  // Employer redesign 2026-12-10: the shared closing line replaces a generic slogan (audit F6).
  contactTitle: HOME_PAGE.closingTitle,
  contactBody: 'Send me the job description. I can walk you through a project that fits the role.',
} as const

// Public tool documentation; no client screenshots or source files are needed.
export const CAROUSEL_STUDY = {
  name: 'Radial Carousel for After Effects',
  type: 'Workflow diagram',
  problem: 'A small layout change can mean moving every layer in a carousel. Radial Carousel keeps the spacing and motion editable in one panel.',
  steps: ['Select stills or precomps', 'Set the arc, gap and bend', 'Update the carousel in place'],
  result: 'For a flatter curve, the editor can change Bend without rebuilding the sequence. Moving anchors keep the end cards from crowding together.',
  label: 'View on GitHub',
  href: 'https://github.com/geraldjove/after-effects-radial-carousel/tree/v1.6.5',
} as const

/* Newest start date first (audit F5, 2026-12-10). The agency contract sits
   inside the freelance practice, so the practice keeps its own row further down
   and the `note` says how the two "Present" rows relate. */
export const EXPERIENCE = [
  {
    dates: 'February 2025–Present',
    role: '3D Artist (contract)',
    context: 'US creative agency · Remote',
    note: 'Part of my freelance practice (since September 2019), which also serves startups and online shops directly.',
    bullets: [
      'I create 3D product visuals and ads, from the first brief to the final image or video.',
      'I review the lighting, packaging and color against the brand’s references.',
      'I turn feedback into specific changes, assign tasks and flag anything that could delay delivery.',
    ],
  },
  {
    dates: 'August 2024–December 2024',
    role: 'Graphic Designer / 3D Artist',
    context: 'Hong Kong-based team · Remote',
    bullets: [
      'I built 3D product models for online shops and ads.',
      'I matched the textures and finishes on each pack to the brand’s references.',
      'I worked with the design and campaign teams to keep the pack shots consistent with the rest of the ads.',
    ],
  },
  {
    dates: 'May 2022–September 2023',
    role: '3D Visual Designer',
    context: 'Hong Kong-based team · Remote',
    bullets: [
      'I took product animations from the first model to the final render for international campaigns.',
      'I used Maya and Nuke to show how medical products work on the inside.',
      'I turned a single scene into short videos, looping GIFs and still images.',
    ],
  },
  {
    dates: 'September 2019–Present',
    role: 'Freelance Multimedia Artist',
    context: 'Independent practice · Remote, Philippines',
    bullets: [
      'I create 3D product images and animations for startups and online shops.',
      'I work directly with clients to turn feedback into revisions.',
      'I adapt the same scene for still ads, short videos and social posts.',
    ],
  },
  {
    dates: 'July 2018–June 2019',
    role: 'Junior Multimedia Artist',
    context: 'Multimedia production · Manila, Philippines',
    bullets: [
      'I rendered 3D product images for promotional videos.',
      'I animated motion graphics for marketing campaigns and social posts.',
      'I worked from the team’s shared asset library and followed its art direction.',
    ],
  },
  {
    dates: 'October 2015–April 2016',
    role: '3D CGI Artist',
    context: 'Animation studio · Manila, Philippines',
    bullets: [
      'I modeled characters and props for animated shows.',
      'I textured the models and checked character proportions against the studio’s design sheets.',
      'I helped assemble and composite scenes in Maya and Toon Boom.',
    ],
  },
] as const

export const CAPABILITIES = [
  {
    "title": "3D Product Visualization",
    "description": "I check the model against the product. Then I adjust the lighting so metal, paper and plastic look distinct."
  },
  {
    "title": "Motion Design",
    "description": "I plan the camera move around the detail the viewer needs to notice."
  },
  {
    "title": "Creative Direction",
    "description": "I give each artist a clear brief and check that the shots work together in the edit."
  },
  {
    "title": "AI-Assisted Production",
    "description": "I use AI tools to explore ideas and produce scenes and layouts, then check the labels, shapes and colors against the product myself."
  }
] as const

export const TOOLS = [
  {
    "title": "3D Skills",
    "items": "UV Mapping · PBR Texturing · Look Development · Lighting · Rendering · Compositing"
  },
  {
    "title": "3D & Rendering",
    "items": "Autodesk Maya · Blender · ZBrush · Substance 3D Painter · 3ds Max · Redshift · Arnold · Cycles · Eevee"
  },
  {
    "title": "Design & Motion",
    "items": "Photoshop · After Effects · Premiere Pro · Nuke · Figma"
  },
  {
    "title": "AI & Creative Technology",
    "items": "ComfyUI · Stable Diffusion · Midjourney · Photoshop Generative Fill · ChatGPT · Codex"
  },
  {
    "title": "Development & Automation",
    "items": "JavaScript · TypeScript · Python · React · Node.js · Supabase · PostgreSQL · Trigger.dev · Vercel · Git · GitHub · API Integrations · n8n"
  }
] as const

export const EDUCATION = [
  { title: 'Bachelor of Science in Multimedia Arts and Science', institution: 'Mapúa University · Manila', dates: 'May 2011–August 2017' },
  { title: '3ds Max Specialist', institution: 'CIIT College of Arts and Technology · Quezon City', dates: 'November 2022–April 2023' },
  { title: 'Full-Stack Web Development', institution: 'Zuitt Coding Bootcamp', dates: null },
  { title: 'Business Entrepreneurship / Sales & Marketing', institution: 'Filipino Institute · Doha, Qatar', dates: null },
] as const
