/**
 * AUTHORED 2026-11-13: public-facing adaptations of the supplied November 2026
 * portfolio and master resume. UI labels and anonymous category descriptions
 * are authored, not quotations. Do not add private source documents, phone
 * numbers, client identities, results, or availability claims here.
 */
export const PROFILE = {
  name: 'Gerald Jove',
  role: '3D Artist & Creative Technologist',
  location: 'Caloocan City, Philippines · UTC+8',
} as const

export const PORTFOLIO_LINKS = {
  work: { label: 'View My Work', href: '/creative-work' },
  about: { label: 'Get to Know Me', href: '/about' },
  contact: { label: 'Let’s Talk', href: '/contact' },
} as const

export const HOME_PAGE = {
  headline: "Hi, I’m Gerald Jove.",
  offer: "I bring ideas to life in 3D. From the first model to the final render, I create product visuals, advertising and animation for brands and creative teams. With over eight years of experience, I combine artistic skill with technology to make ideas worth seeing.",
  metaTitle: 'Gerald Jove — 3D Artist & Creative Technologist',
  description: '3D product visuals, advertising creative and motion design by Gerald Jove. Helping brands and creative teams bring products to life.',
  edition: 'Portfolio / 2026',
  indexLabel: 'Page index',
  introduction: 'From the first idea to the final image, I bring creative thinking, an eye for detail and the right technology together.',
  workEyebrow: '01 / Selected work',
  workTitle: 'Good design starts with a reason.',
  workIntro: "Created by me, from 3D modeling and texturing to lighting, layout and final rendering.",
  workLink: 'Explore My Work',
  reelEyebrow: '02 / Motion & animation',
  reelTitle: 'Some things are better shown in motion.',
  selectedReelTitle: 'Motion reel',
  selectedReelIntro: 'From a product reveal to a close-up of how it works, I use motion to show what a still image can’t.',
  reelSummaryLabel: 'Read a scene guide',
  reelSummary: 'The reel cuts from a gold drop to a bottle on a teal set. A red character walks through a park. Buildings, screens and titles follow before my name appears.',
  reelFallback: 'Open the video file',
  aboutEyebrow: '03 / About me',
  aboutTitle: 'Creative by nature. Technical by choice.',
  aboutIntro: 'I’m Gerald, a 3D artist from the Philippines with over eight years of experience in product visuals, advertising and animation.',
  currentRole: 'I work with brands and creative teams to turn ideas into finished visuals.',
  aboutDetail: 'I also build tools that help artists spend less time on repetitive tasks and more time creating.',
  contactEyebrow: '04 / Contact',
  contactTitle: 'Your next great visual starts with an idea.',
  contactIntro: 'Whether you’re launching a product, planning a campaign or building a creative team, I’d love to hear what you’re working on.',
} as const

export const WORK_PAGE = {
  metaTitle: '3D Product Visualization & Advertising Portfolio — Gerald Jove',
  description: 'Explore Gerald Jove’s portfolio of 3D product renders, advertising creative, packaging visuals, character design and animation.',
  eyebrow: 'Selected work / Portfolio',
  title: 'Good ideas. Great visuals.',
  intro: 'A collection of my work across 3D product visuals, advertising, packaging, character design and animation.',
  authorship: "All portfolio artwork shown here was created by me. I handled the 3D modeling, UV mapping, texturing, lighting, scene layout and rendering, from the first model to the final image.",
  assetCredit: "My credits describe the 3D artwork. Existing logos, packaging graphics and product designs belong to their respective owners.",
  categoriesLabel: 'Work categories',
  galleryLabel: 'Selected work',
  enlargeLabel: 'View larger image',
  motionTitle: 'Bring the idea to life.',
  motionIntro: 'Product animation, camera movement and visual storytelling that reveal more than a single image can.',
  contactTitle: 'Have something you’d like to bring to life?',
  contactBody: 'Tell me about your project, and let’s explore what we can create.',
} as const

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
  title: 'I’m an artist who loves solving problems.',
  bio: ['I’m Gerald, a 3D artist based in the Philippines with over eight years of experience in creative production.', 'I specialize in product visuals, advertising and animation, combining creative skills with technology to bring ideas to life.', 'I enjoy figuring out how things work, whether that means making a product look more realistic, finding a better way to tell a story or building a tool that makes an artist’s job easier.', 'I care about how the work looks, why it works and how we can make it better.'],
  experienceEyebrow: '01 / Experience',
  experienceTitle: 'My creative journey',
  experienceIntro: 'I’ve worked across animation studios, creative agencies and independent projects with teams in the Philippines and overseas. My current agency contract runs alongside my independent freelance practice.',
  capabilitiesEyebrow: '02 / Expertise',
  capabilitiesTitle: 'What I bring to the team',
  technicalEyebrow: 'Beyond the visuals',
  technicalTitle: 'I build tools, too.',
  technicalIntro: 'Being an artist has taught me that a lot of creative time goes into repetitive work. That’s why I develop tools that simplify creative tasks.',
  technicalExamples: 'I use AI-assisted development to build and test solutions using Python, JavaScript and TypeScript. From Maya tools that help artists set up scenes to After Effects tools that automate layer placement, I look for ways to make the creative process easier.',
  toolsEyebrow: '03 / My toolkit',
  toolsTitle: 'The tools behind my work',
  toolsIntro: 'The right tool depends on the project. These are some of the technologies I work with.',
  educationEyebrow: '04 / Education',
  educationTitle: 'Always learning',
  contactTitle: 'Great work starts with great collaboration.',
  contactBody: 'I’m interested in working with people who care about creativity, quality and finding better ways to do things.',
} as const

export const EXPERIENCE = [
  {
    dates: 'February 2025–Present',
    role: 'Freelance 3D Artist',
    context: 'US-based creative agency · Remote contract',
    bullets: [
      'I create 3D product visuals and ads, from the first brief to the final image or video.',
      'I review the lighting, packaging and color against the brand’s references.',
      'I guide artists through revisions and build AI-assisted tools that simplify production.',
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
    "description": "Realistic product visuals built with careful attention to shape, materials, lighting and composition."
  },
  {
    "title": "Motion Design",
    "description": "Animation that gives products movement, personality and a clearer story."
  },
  {
    "title": "Creative Direction",
    "description": "Turning ideas into a clear visual direction and helping artists deliver consistent work."
  },
  {
    "title": "AI-Assisted Production",
    "description": "Using AI to explore ideas, test creative directions and support production while keeping creative decisions in human hands."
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
