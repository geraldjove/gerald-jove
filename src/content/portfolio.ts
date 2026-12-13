/**
 * AUTHORED 2026-11-13: public-facing adaptations of the supplied November 2026
 * portfolio and master resume. UI labels and anonymous category descriptions
 * are authored, not quotations. Do not add private source documents, phone
 * numbers, client identities, results, or availability claims here.
 * The one exception is HOME_PAGE.availability, which Gerald approved word for
 * word on 2026-12-10.
 */
export const PROFILE = {
  name: 'Gerald Jove',
  role: '3D Artist & Creative Technologist',
  location: 'Caloocan City, Philippines · UTC+8',
} as const

export const PORTFOLIO_LINKS = {
  work: { label: 'View My Work', href: '/creative-work' },
  about: { label: 'Get to Know Me', href: '/about' },
  contact: { label: 'Contact', href: '/contact' },
  /* Gerald's decision, 2026-12-10: a public CV built from the master résumé with
     phone and email removed (docs/2026-12-10-employer-redesign/build-public-cv.mjs,
     gitignored). The site shows no email address; the form is the contact route. */
  cv: { label: 'Download CV', href: '/gerald-jove-cv.pdf' },
} as const

/* Employer-facing edit. Keep the availability sentence and credits intact. */
export const HOME_PAGE = {
  lede: 'I help teams choose which product details to show. I brief artists, review drafts and build 3D scenes alongside them.',
  allProjects: 'All projects',
  workJump: 'Selected work',
  reelJump: 'Motion reel',
  moreWork: 'More work',
  projectLink: 'View project',
  next: 'Next project',
  previous: 'Previous project',
  approach: 'How I work',
  approachTitle: 'Before I build the scene, I ask what the viewer needs to see.',
  approachText: 'If the finish matters, I’ll suggest a close-up. If the point is how the lid opens, I’ll show it in motion. That gives the team a reason for each shot and a clear way to review it.',
  approachLink: 'How I work with artists',
  availability: 'Open to remote full-time roles from January 2027.',
  metaTitle: 'Gerald Jove — 3D Artist & Creative Technologist',
  description: 'Gerald Jove is a 3D artist and creative technologist in Metro Manila. Explore product renders, motion design and tools he builds for creative teams.',
  workTitle: 'Selected work',
  workLink: 'All case studies',
  reelTitle: 'In motion',
  selectedReelTitle: 'Motion reel',
  selectedReelIntro: 'Watch how a change of angle, a cut or a shift in light draws your eye to the product.',
  reelSummaryLabel: 'Read a scene guide',
  reelSummary: 'A green spiral rises from a bottle. A can spins in a pink tunnel, then a watch face fills the screen. A phone interface and a red character lead to a keyboard. A key opens onto red stairs. A figure falls through darkness, followed by a view of Earth. Blue lettering spells Gerald Jove beside the title 3D Artist & Creative Technologist and geraldjove.com.',
  reelFallback: 'Open the video file',
  toolsTitle: 'Tools I build',
  toolsIntro: 'When an edit takes longer to set up than to make, I look for a way to give that time back to the artist.',
  toolsCaseStudyLabel: 'Read my process',
  closingTitle: 'What is your team working on?',
  aboutIntro: 'Tell me about the role, who I’d work with and the first project we’d tackle together.',
} as const

export const WORK_PAGE = {
  metaTitle: '3D Product Visualization & Advertising Portfolio — Gerald Jove',
  description: 'Explore Gerald Jove’s portfolio of 3D product renders, advertising creative, packaging visuals, character design and animation.',
  /* No eyebrow since 2026-12-10: the Case studies | Gallery switch (WORK_VIEWS) sits there. */
  title: 'Selected work',
  intro: 'Open a project to see the finished frames, why I made each choice and what I contributed.',
  /* The blanket "All portfolio artwork shown here was created by me…" line was
     removed 2026-12-10 (audit F3/§5): each project now states its own role. The
     audit's replacement role note waits on decision G3. */
  assetCredit: "My credits describe the 3D artwork. Existing logos, packaging graphics and product designs belong to their respective owners.",
  caseStudiesTitle: 'Case studies',
  moreTitle: 'More product renders and ads',
  enlargeLabel: 'View larger image',
  motionEyebrow: 'Motion Design',
  motionTitle: 'In motion',
  motionIntro: 'Product animation, camera movement and visual storytelling that reveal more than a single image can.',
  contactTitle: HOME_PAGE.closingTitle,
  roleLabel: 'Role',
} as const

/* Work → Gallery, 2026-12-10, at Gerald's request ("a portfolio gallery … like an
   artstation gallery … in the work tab"). "Gallery" is his word. The meta title
   and description are AUTHORED and await his review; everything else reuses
   approved Work copy. */
export const GALLERY_PAGE = {
  metaTitle: 'Static Ad & 3D Render Gallery — Gerald Jove',
  description: 'A gallery of static ads, 3D product renders and character work by Gerald Jove.',
  title: 'Gallery',
  assetCredit: WORK_PAGE.assetCredit,
  enlargeLabel: WORK_PAGE.enlargeLabel,
  close: 'Close',
  contactTitle: WORK_PAGE.contactTitle,
  /* Album pages (2026-12-10, "inside the gallery let's have albums"). AUTHORED:
     the back link mirrors the project pages' "← Back to Work"; the rest await review. */
  backLabel: '← Back to Gallery',
  albumCount: '{count} images',
  moreAlbums: 'More albums',
  albumMetaTitle: '{album} — Gallery | Gerald Jove',
  albumDescription: '{album}: static ads and 3D product renders by Gerald Jove.',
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
  title: string
  description: string
  headline: string
  teaser: string
  kind: 'image' | 'video'
  studies?: readonly { title: string; caption: string }[]
}

/** Editorial order only: these numbers are not project counts or results. */
export const WORK_CATEGORIES: readonly PortfolioWorkCategory[] = [
  {
    "id": "campaign-creative",
    "title": "Advertising Creative",
    "headline": "Made to catch the eye.",
    "description": "I create ads that put the product first. The goal is to make the message clear, even when someone only has a few seconds to look.",
    "teaser": "Product-focused visuals made for digital campaigns.",
    "kind": "image",
    "studies": [
      {
        "title": "Two Flavors, Two Moods",
        "caption": "Two flavors, two distinct looks. Blue creates a cool, bold feel, while warm orange draws attention to the product."
      },
      {
        "title": "From the Car to the Track",
        "caption": "Two different products, two different creative directions. I built each visual around its own product, using a car-window scene for one and a track setting for the other. Both images were created by me, from 3D modeling and texturing to lighting, layout and rendering."
      }
    ]
  },
  {
    "id": "product-cgi",
    "title": "3D Product Visuals",
    "headline": "Every detail makes a difference.",
    "description": "I use 3D to bring out the shape, texture and finish of a product with full control over the lighting and camera.",
    "teaser": "Realistic renders that bring products to life.",
    "kind": "image",
    "studies": [
      {
        "title": "The Product Lineup",
        "caption": "A consistent look across different products makes it easier to compare their shapes and packaging."
      },
      {
        "title": "Soft Meets Solid",
        "caption": "Soft folds, sharp edges and realistic reflections highlight the difference between flexible packaging and a solid tin."
      }
    ]
  },
  {
    "id": "packaging-materials",
    "title": "Packaging Visuals",
    "headline": "More than what’s on the label.",
    "description": "I bring attention to the small details that make packaging feel real, from the printed artwork to the materials beneath it.",
    "teaser": "A closer look at every shape, texture and finish.",
    "kind": "image",
    "studies": [
      {
        "title": "Inside and Out",
        "caption": "A closer look at the packaging, from the artwork on the lid to the finish inside."
      },
      {
        "title": "Repetition as Design",
        "caption": "A single product shape becomes a bold visual pattern through careful placement and composition."
      }
    ]
  },
  {
    "id": "character-design",
    "title": "Character Design",
    "headline": "Built with personality.",
    "description": "I designed and built these characters from the ground up, then brought them into different worlds while keeping their personalities and visual identity consistent.",
    "teaser": "Expressive characters built to tell a story.",
    "kind": "image",
    "studies": [
      {
        "title": "Same Characters, Different Worlds",
        "caption": "Characters I designed, modeled and rigged, brought to life across different scenes through lighting, posing and rendering."
      },
      {
        "title": "Expressions That Tell a Story",
        "caption": "I designed, modeled and rigged these characters, then used poses, expressions, lighting and composition to give them personality."
      }
    ]
  },
  {
    "id": "motion",
    "title": "Motion Design",
    "headline": "Bring the idea to life.",
    "description": "Product animation, camera movement and visual storytelling that reveal more than a single image can.",
    "teaser": "Product animation, camera movement and visual storytelling that reveal more than a single image can.",
    "kind": "video"
  }
]

export const MEDIA_COPY = {
  image: { label: 'Image placeholder', status: 'No image here yet', format: '4:3' },
  video: { label: 'Video placeholder', status: 'No video to play yet', format: '16:9' },
  reelNumber: 'REEL',
} as const

export const ABOUT_PAGE = {
  metaTitle: 'About Gerald Jove — 3D Artist & Creative Technologist',
  description: 'Meet Gerald Jove, a 3D artist with over eight years of experience in creative production, product visuals and creative technology.',
  eyebrow: 'Gerald Jove / 3D Artist & Creative Technologist',
  title: 'I turn a brief into shots we can build.',
  lede: 'I’m Gerald, a 3D artist with over eight years in animation and multimedia production. Since February 2025, I’ve worked remotely with a US creative agency. When I brief another artist, I start with what the viewer needs to see. For a hinged gum tin, I used a top view to show the printed lid and an open view to show the depth of the tray.',
  teamIntro: 'A note like “make it pop” leaves the artist guessing. I’d rather point to the reflection hiding the label, then work with the artist to find a better angle for the light.',
  experienceEyebrow: '01 / Experience',
  experienceTitle: 'Where I’ve worked',
  experienceIntro: 'My background spans character animation, product visualization and advertising. My current agency contract is part of my freelance practice.',
  capabilitiesEyebrow: '02 / Expertise',
  capabilitiesTitle: 'What I bring to the team',
  technicalEyebrow: 'Beyond the visuals',
  technicalTitle: 'I build tools, too.',
  technicalIntro: 'In After Effects, I wanted editors to be able to change a whole carousel without moving each layer by hand.',
  technicalExamples: 'I use AI-assisted development to build and test tools in Python, JavaScript and TypeScript. I start with a task I can watch an artist do, like setting up a Maya scene or adjusting the spacing in an After Effects layout.',
  toolsEyebrow: '03 / My toolkit',
  toolsTitle: 'The tools behind my work',
  toolsIntro: 'I use these for production, review and AI-assisted development.',
  educationEyebrow: '04 / Education',
  educationTitle: 'Education and training',
  // Employer redesign 2026-12-10: the shared closing line replaces a generic slogan (audit F6).
  contactTitle: HOME_PAGE.closingTitle,
  contactBody: 'Tell me what you need from the person joining your team. I can walk you through a relevant piece of work.',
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
    "description": "I check the model against the product, then use lighting to separate metal, paper and plastic."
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
    "description": "I use AI to preview ideas, then check the labels, shapes and colors against the product myself."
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
