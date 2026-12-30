import { WORK_CTA } from './creative-work'
import { INQUIRY_TYPES } from './contact-inquiry-types.js'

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
  /** Original Figma label, when the field came from that design. */
  node?: string
  type: 'text' | 'email' | 'select' | 'textarea'
  required: boolean
  placeholder?: string
  autocomplete?: string
  options?: { value: string; label: string }[]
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
    label: 'Company or team (optional)',
    node: '33:521',
    type: 'text',
    required: false,
    placeholder: 'Your company name',
    autocomplete: 'organization',
  },
  {
    name: 'inquiryType',
    label: 'Inquiry type (optional)',
    type: 'select',
    required: false,
    options: INQUIRY_TYPES,
  },
  {
    name: 'deadline',
    label: 'Timing (optional)',
    node: '33:523',
    type: 'text',
    required: false,
    placeholder: 'Start date or project deadline',
  },
  {
    name: 'message',
    label: 'Your message',
    node: '33:525',
    type: 'textarea',
    required: true,
    placeholder: 'What would you like us to work on together?',
  },
]

export const CONTACT = {
  eyebrow: 'Get in touch',
  /* Audit §5 contact head, 2026-12-10. The audit's "Email me at … or use the
     form." opening is left out: Gerald chose to show no email address. */
  h1: 'Tell me about the role.',
  lede: 'What would you want me to take on first? Share the job description or a few lines about your team. For a project, a rough brief is enough.',
  /* The client sales questions were removed 2026-12-10 (audit F3); nothing replaces them. */
  body: [] as string[],
  locationLabel: 'Based in:',
  formHeading: 'Send me a note',
  submitLabel: 'Send Message',
  submittingLabel: 'Sending your message…',
  selectPlaceholder: 'Not specified',
  faqHeading: 'Frequently asked questions',
  // The job question leads: most visitors are now hiring, not commissioning.
  questions: [
    {
      question: 'Can I contact you about a job or creative role?',
      answer: 'Absolutely. Tell me about your team, the role and what you’re looking for.',
    },
    {
      question: 'What should I include in my message?',
      answer: 'For a role, the team, responsibilities and working hours are helpful. For a project, tell me what you want to show and where the work will appear.',
    },
    {
      question: 'What if I only have a rough idea?',
      answer: 'That’s fine. We can start with your idea and work out the creative direction from there.',
    },
    {
      question: 'Do you use AI in your work?',
      answer: 'Yes. I combine hands-on 3D and creative direction with AI-assisted production, and I use AI to build tools. I check generated visuals against product references before using them.',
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
