import assert from 'node:assert/strict'
import http from 'node:http'
import https from 'node:https'
import net from 'node:net'
import tls from 'node:tls'
import dgram from 'node:dgram'
import { syncBuiltinESMExports } from 'node:module'

// Process-local transport guards fail closed if a future handler bypasses fetch.
// This is an executable network-API guard, not an OS-level sandbox/packet capture.
let blockedTransportAttempts = 0
function denyTransport() {
  blockedTransportAttempts++
  throw new Error('Network disabled in local contact regression test')
}
http.request = http.get = https.request = https.get = denyTransport
net.Socket.prototype.connect = tls.connect = dgram.createSocket = denyTransport
syncBuiltinESMExports()
const upstreamMarker = 'SYNTHETIC_PRIVATE_UPSTREAM_MARKER'

// Node 22.18+ runs the existing TypeScript handler directly. This process uses
// synthetic configuration and a fetch stub installed BEFORE importing the handler.
// Never load .env or perform a real CRM submission in a local regression check.
delete process.env.HUBSPOT_PORTAL_ID
delete process.env.HUBSPOT_FORM_GUID
const calls = []
let upstreamStatus = 200
let networkFailure = false
globalThis.fetch = async (input, init) => {
  assert.equal(String(input), 'https://api.hsforms.com/submissions/v3/integration/submit/local-test-portal/local-test-form', 'Only the synthetic provider target is allowed')
  calls.push({ url: String(input), body: JSON.parse(init.body) })
  if (networkFailure) throw new Error('Synthetic network failure')
  return new Response(upstreamStatus >= 400 ? upstreamMarker : null, { status: upstreamStatus })
}
const { POST, GET } = await import('../api/contact.ts')
const fields = { name: 'Local Portfolio Test', email: 'portfolio@example.invalid', company: 'Synthetic', deadline: 'Before the May launch', message: 'Local-only test; no transmission.' }
function request(values = fields, json = true) {
  // The enhanced fetch sends multipart; a native HTML form sends URL-encoded data.
  const body = json ? new FormData() : new URLSearchParams()
  for (const [name, value] of Object.entries(values)) {
    for (const entry of Array.isArray(value) ? value : [value]) body.append(name, entry)
  }
  return new Request('http://127.0.0.1/api/contact', { method: 'POST', body, headers: { Accept: json ? 'application/json' : 'text/html' } })
}
let checks = 0
function equal(actual, expected, name) { assert.deepEqual(actual, expected, name); checks++ }
equal(GET().status, 405, 'GET denied')
equal((await POST(request())).status, 503, 'Unconfigured handler fails closed')
equal(calls.length, 0, 'Unconfigured handler makes no request')
process.env.HUBSPOT_PORTAL_ID = 'local-test-portal'
process.env.HUBSPOT_FORM_GUID = 'local-test-form'
for (const [label, values] of [
  ['empty', {}], ['invalid email', { ...fields, email: 'invalid' }],
  ['missing message', { ...fields, message: '' }], ['missing name', { ...fields, name: '' }],
]) equal((await POST(request(values))).status, 400, label)
equal(calls.length, 0, 'Invalid input makes no request')
equal((await POST(request({ ...fields, _gotcha: 'bot' }))).status, 204, 'Honeypot absorbs bot')
equal(calls.length, 0, 'Honeypot makes no request')
equal((await POST(request())).status, 204, 'Synthetic upstream success')
equal(calls[0].body.fields.map(item => item.name).sort(), ['company', 'email', 'firstname', 'message'], 'Only existing CRM text properties sent')
equal(calls[0].body.fields.find(item => item.name === 'firstname').value, fields.name, 'Full name not split')
const latestFields = () => Object.fromEntries(calls.at(-1).body.fields.map(({ name, value }) => [name, value]))
equal(latestFields().message, `${fields.message}\n\nProject deadline: ${fields.deadline}`, 'Free-text deadline reaches the message intact')
const { deadline, company, ...minimum } = fields
equal((await POST(request(minimum))).status, 204, 'No deadline or company needed')
equal(latestFields(), { firstname: fields.name, email: fields.email, message: fields.message }, 'No blank deadline suffix or extra contact properties')
equal((await POST(request({ ...minimum, deadline: '  ', timeline: 'arbitrary text' }))).status, 204, 'Whitespace-only deadline is optional')
equal(latestFields().message, fields.message, 'Blank deadline does not alter the note')
equal('timeline' in latestFields(), false, 'Free text does not go into a CRM dropdown')
equal((await POST(request({ ...minimum, timeline: 'Just exploring' }))).status, 204, 'Older form still accepted')
equal(latestFields().timeline, 'Just exploring', 'Older valid timeline preserved')
const native = await POST(request(minimum, false))
equal([native.status, native.headers.get('location')], [303, '/thank-you'], 'No-JS success redirects locally')

for (const enhanced of [false, true]) {
  const mode = enhanced ? 'enhanced' : 'native'
  for (const [inquiryType, label] of [
    ['', ''], ['employment', 'Employment'], ['freelance', 'Freelance project'], ['creative-technology', 'Creative technology project'],
  ]) {
    const previousCalls = calls.length
    const result = await POST(request({ ...fields, inquiryType }, enhanced))
    equal([result.status, result.headers.get('location')], enhanced ? [204, null] : [303, '/thank-you'], `${mode}: ${inquiryType || 'blank'} succeeds`)
    equal(calls.length, previousCalls + 1, `${mode}: forwards exactly once`)
    const message = `${fields.message}\n\nProject deadline: ${fields.deadline}` + (label ? `\n\nInquiry type: ${label}` : '')
    equal(latestFields(), { firstname: fields.name, email: fields.email, company, message }, `${mode}: only the existing message carries the inquiry`)
  }
  const beforeInvalid = calls.length
  for (const inquiryType of ['Unlisted', ['employment', 'freelance']]) {
    const rejected = await POST(request({ ...minimum, inquiryType }, enhanced))
    equal(rejected.status, 400, `${mode}: invalid or repeated inquiry rejected`)
    equal(rejected.headers.get('content-type').split(';')[0], enhanced ? 'application/json' : 'text/plain', `${mode}: correct failure format`)
    const error = enhanced ? (await rejected.json()).error : await rejected.text()
    equal(error, 'Choose a listed inquiry type or leave it blank.', `${mode}: actionable error without reflecting input`)
  }
  equal(calls.length, beforeInvalid, `${mode}: no upstream request for an invalid inquiry`)
}
upstreamStatus = 500
const rejected = await POST(request())
equal(rejected.status, 502, 'Upstream error becomes safe failure')
const rejectedBody = await rejected.text()
equal(rejectedBody.includes('local-test-portal'), false, 'No provider identifier disclosed')
equal(rejectedBody.includes(upstreamMarker), false, 'Nonempty private upstream body is not disclosed')
networkFailure = true
equal((await POST(request())).status, 502, 'Network error becomes safe failure')
equal(blockedTransportAttempts, 0, 'Handler never attempts a real network transport')
console.log(JSON.stringify({ result: 'PASS', assertions: checks, syntheticUpstreamCalls: calls.length, blockedTransportAttempts, networkMode: 'fetch stub plus fail-closed process-local transport guards' }, null, 2))
