import { WORK_CTA } from './creative-work'

/**
 * Contact page copy and form schema.
 *
 * AUTHORED 2026-09-09: professional enquiries; the existing form schema is retained.
 * Node IDs remain as references to the original layout.
 *
 * ⚠ The form dropped from seven fields to five on 2026-08-17, per the Figma and
 * confirmed by Gerald. The removed two were `service` ("What do you need?") and
 * `budget` ("Budget range"). The Figma draws no equivalent of either.
 */

/**
 * ⚠ Same-origin since 2026-08-18. This was `https://formspree.io/f/mvoeqbpk`,
 * posted to directly from the browser; it now goes to `api/contact.ts`, which
 * forwards to HubSpot.
 *
 * Three things follow, and all three are easy to undo by accident:
 *   • `connect-src` and `form-action` are back to `'self'` — formspree.io was
 *     removed from both. Re-pointing this at any third-party host means
 *     re-widening the CSP in `vercel.json`.
 *   • The no-JS native POST still works, because the function reads
 *     `request.formData()` and answers a 303 to /thank-you.
 *   • Which CRM is behind it is not knowable from here, on purpose. Swapping
 *     HubSpot for Klaviyo touches `api/contact.ts` and nothing else.
 *
 * ⚠ It needs HUBSPOT_PORTAL_ID and HUBSPOT_FORM_GUID set in Vercel. Without
 * them the route answers 503 and the form reports a neutral failure — see
 * `.env.example`.
 */
export const CONTACT_ENDPOINT = '/api/contact'

export interface Field {
  name: string
  label: string
  /** Figma node id of the label text, for traceability. */
  node: string
  type: 'text' | 'email' | 'select' | 'textarea'
  required: boolean
  placeholder?: string
  autocomplete?: string
  options?: string[]
}

export const FIELDS: Field[] = [
  {
    name: 'name',
    label: 'Your name',
    node: '33:518',
    type: 'text',
    required: true,
    placeholder: 'First and last name',
    autocomplete: 'name',
  },
  {
    name: 'email',
    label: 'Email address',
    node: '33:519',
    type: 'email',
    required: true,
    placeholder: 'you@company.com',
    autocomplete: 'email',
  },
  {
    name: 'company',
    label: 'Company or brand (optional)',
    node: '33:521',
    type: 'text',
    required: false,
    placeholder: 'Your company name',
    autocomplete: 'organization',
  },
  {
    name: 'deadline',
    label: 'Project deadline (optional)',
    node: '33:523',
    type: 'text',
    required: false,
    placeholder: 'When do you need the work?',
  },
  {
    name: 'message',
    label: 'Tell me what you’re working on',
    node: '33:525',
    type: 'textarea',
    required: true,
    placeholder: 'Tell me about your product, project, goals or the role you’re hiring for.',
  },
]

export const CONTACT = {
  eyebrow: 'Get in touch',
  h1: { lead: 'Let’s make something ', accent: 'great together.' },
  body: [
    'Need product visuals for your next launch? Planning a new ad campaign? Looking for a creative partner for your team?',
    'Tell me what you have in mind. You don’t need to have everything figured out before reaching out.',
  ],
  locationLabel: 'Based in:',
  formHeading: 'Tell me about your project',
  submitLabel: 'Let’s Get Started',
  submittingLabel: 'Sending your message…',
  selectPlaceholder: 'Choose a timeframe',
  faqHeading: 'Frequently asked questions',
  questions: [
    {
      question: 'What should I include in my message?',
      answer: 'A short description of your product, the kind of visuals you need and where you plan to use them. If you have a deadline, include that too.',
    },
    {
      question: 'What if I only have a rough idea?',
      answer: 'That’s fine. We can start with your idea and work out the creative direction from there.',
    },
    {
      question: 'Do you use AI in your work?',
      answer: 'Yes, when it makes sense for the project. I use AI to explore ideas and support production, while I guide the creative direction and review the results.',
    },
    {
      question: 'Can I contact you about a job or creative role?',
      answer: 'Absolutely. Tell me about your team, the role and what you’re looking for.',
    },
  ],
  success: {
    heading: 'Your message is on its way.',
    body: 'Thanks for reaching out. I’ll read your message and get back to you by email.',
    link: WORK_CTA,
  },
  error: {
    heading: 'Your message couldn’t be sent.',
    fallbackBlank: 'contactErrorFallback',
    neutralBody: 'Your details are still here. Please try sending your message again.',
    returnLabel: 'Return to Form',
  },
} as const

/** Dialogs and inline outcomes share their copy; native success lands on Thank You. */
export const DIALOGS = {
  success: {
    node: '33:648',
    heading: CONTACT.success.heading,
    body: CONTACT.success.body,
    action: { ...WORK_CTA, arrow: true },
  },
  error: {
    node: '33:649',
    heading: CONTACT.error.heading,
    body: CONTACT.error.neutralBody,
    action: { label: CONTACT.error.returnLabel },
  },
} as const

export const THANK_YOU = {
  h1: 'Thanks for reaching out.',
  body: 'Your message has been sent. I’ll read through your details and get back to you by email. In the meantime, feel free to explore more of my creative work.',
  link: WORK_CTA,
} as const
