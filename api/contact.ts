/**
 * Contact form — HubSpot Forms API, server side.
 *
 * Replaces the direct-to-Formspree POST. HubSpot's submission endpoint
 * (`api.hsforms.com/submissions/v3/integration/submit/{portalId}/{formGuid}`)
 * needs no API key and DOES support CORS, so this could have been called from
 * the browser. It is proxied anyway, for three reasons:
 *
 *   1. `connect-src` and `form-action` stay `'self'`. No vendor host is added to
 *      the CSP, and swapping HubSpot for Klaviyo later touches no header.
 *   2. HubSpot's endpoint only accepts JSON, so a browser-direct version would
 *      have broken the no-JS native form POST — audit finding H3, deliberately
 *      fixed once already. Here the same handler serves both.
 *   3. The portal id and form guid stop being published in the page source.
 *
 * ⚠ SWAPPING TO KLAVIYO IS A CHANGE TO THIS FILE ONLY. Gerald asked for
 * "HubSpot or Klaviyo" and HubSpot is what shipped: the contact form starts
 * a conversation, which is a CRM job. Klaviyo is built around email marketing and
 * ecommerce events. If that call is wrong, replace `submitToHubSpot` — nothing
 * else in the repository knows which vendor is behind this route.
 *
 * Vercel Web Standard signature — no `@vercel/node`, no config.
 */

import { INQUIRY_TYPES } from '../src/content/contact-inquiry-types.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Where a no-JS submission lands. Must stay a real page in the build. */
const SUCCESS_PATH = '/thank-you'

interface Config {
  portalId: string
  formGuid: string
}

function config(): Config | null {
  const portalId = process.env.HUBSPOT_PORTAL_ID
  const formGuid = process.env.HUBSPOT_FORM_GUID
  if (!portalId || !formGuid) return null
  return { portalId, formGuid }
}

const json = (body: unknown, status: number): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  })

/**
 * ⚠ The response SHAPE depends on how the form was submitted, not on the result.
 * `fetch` sets `Accept: application/json` and wants a body it can branch on; the
 * native no-JS POST is a document navigation and wants a redirect, or the
 * visitor is left staring at raw JSON. Getting this wrong is invisible with JS
 * enabled, which is exactly how it would ship broken.
 */
function respond(wantsJson: boolean, ok: boolean, status: number, message?: string): Response {
  if (wantsJson) return ok ? new Response(null, { status: 204 }) : json({ error: message }, status)
  // 303 so the browser re-issues as GET and a refresh cannot resubmit the form.
  if (ok) return new Response(null, { status: 303, headers: { location: SUCCESS_PATH } })
  return new Response(message ?? 'Your message didn’t send.', {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  })
}

/** HubSpot's existing timeline field is a dropdown, not a free-text deadline.
 * Keep optional deadline and inquiry details in the existing message property.
 * Older open forms may still send one of the original timeline options. */
async function submitToHubSpot(cfg: Config, fields: FormData, pageUri: string, inquiryLabel?: string): Promise<Response> {
  const text = (name: string) => String(fields.get(name) ?? '').trim()
  const deadline = text('deadline')
  let message = text('message')
  if (deadline) message += `\n\nProject deadline: ${deadline}`
  if (inquiryLabel) message += `\n\nInquiry type: ${inquiryLabel}`
  const contactFields = [
    { name: 'firstname', value: text('name') },
    { name: 'email', value: text('email') },
    { name: 'message', value: message },
  ]
  if (text('company')) contactFields.push({ name: 'company', value: text('company') })
  const legacyTimeline = text('timeline')
  if (['Now', 'Next quarter', 'Just exploring'].includes(legacyTimeline)) {
    contactFields.push({ name: 'timeline', value: legacyTimeline })
  }
  const payload = {
    fields: contactFields.map(field => ({ ...field, objectTypeId: '0-1' })),
    context: { pageUri, pageName: 'Contact — geraldjove.com' },
  }

  return fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${cfg.portalId}/${cfg.formGuid}`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    },
  )
}

export async function POST(request: Request): Promise<Response> {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json')

  const cfg = config()
  if (!cfg) {
    return respond(wantsJson, false, 503, 'The form is unavailable right now. Please try again later.')
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return respond(wantsJson, false, 400, 'The form could not read your message. Go back and try again.')
  }

  /* Honeypot. Answered as SUCCESS on purpose: a bot that is told it failed
     retries with the field removed. The client script does the same thing so a
     real visitor never sees a difference. */
  if (String(form.get('_gotcha') ?? '').trim()) return respond(wantsJson, true, 204)

  /* Browser validation is a convenience, never the authority. This also keeps
     native no-JS submissions and direct requests from creating incomplete CRM
     records when the client enhancement is unavailable or bypassed. */
  const requiredFields = ['name', 'email', 'message'] as const
  if (requiredFields.some((name) => !String(form.get(name) ?? '').trim())) {
    return respond(wantsJson, false, 400, 'Please fill in each required field.')
  }

  const email = String(form.get('email') ?? '').trim()
  if (!EMAIL.test(email)) {
    return respond(wantsJson, false, 400, 'Check your email address, then try again.')
  }

  const inquiryValues = form.getAll('inquiryType')
  const inquiry = INQUIRY_TYPES.find(({ value }) => value === inquiryValues[0])
  if (inquiryValues.length > 1 || (inquiryValues[0] && !inquiry)) {
    return respond(wantsJson, false, 400, 'Choose a listed inquiry type or leave it blank.')
  }

  let res: Response
  try {
    res = await submitToHubSpot(cfg, form, request.headers.get('referer') ?? 'https://geraldjove.com/contact', inquiry?.label)
  } catch (error) {
    console.error('[contact] hubspot unreachable', error)
    return respond(wantsJson, false, 502, 'Your message didn’t send. Please try again.')
  }

  if (res.ok) return respond(wantsJson, true, 204)

  /* HubSpot returns 400 with a per-field breakdown. It is logged for the
     operator and NOT shown: its wording names HubSpot internals and would leak
     the vendor and the form guid into visitor-facing copy. */
  console.error('[contact] hubspot', res.status, await res.text().catch(() => ''))
  return respond(wantsJson, false, 502, 'Your message didn’t send. Please try again.')
}

export function GET(): Response {
  return json({ error: 'Method not allowed.' }, 405)
}
