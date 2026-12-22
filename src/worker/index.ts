import { Hono } from 'hono'

import { SERVICES } from '../content'
import { formatEuro, timingLabel } from '../lib/format'
import { validateContact, validateQuoteRequest, type FieldErrors } from '../shared/validation'

// Il Worker davanti al sito statico. L'unica rotta API è POST /api/contact:
// convalida la richiesta e invia una email reale alla chef con Resend.
// Le chiavi stanno nelle variabili d'ambiente (RESEND_API_KEY, CONTACT_TO,
// CONTACT_FROM): mai nel codice. Senza chiave la rotta risponde 503 e il
// modulo mostra un errore: nessun falso successo.
type Env = {
  ASSETS: Fetcher
  RESEND_API_KEY?: string
  CONTACT_TO?: string
  CONTACT_FROM?: string
}

const app = new Hono<{ Bindings: Env }>()

const DEFAULT_TO = 'ciao@micheladomizi.com'
const DEFAULT_FROM = 'Sito Chef Michela Domizi <onboarding@resend.dev>'

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) =>
  Response.json({ error: 'Controlla i campi evidenziati.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Invia un oggetto JSON.' }, { status: 400 })

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

const esc = (v: unknown) =>
  str(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

type Mail = { subject: string; text: string; html: string; replyTo: string }

function quoteMail(body: Record<string, unknown>): Mail {
  const service = SERVICES.find((s) => s.slug === body.service)
  const serviceName = service?.name ?? str(body.service)
  const budget = typeof body.budget === 'number' ? body.budget : 0
  const timing = typeof body.timing === 'number' ? body.timing : 0
  const eventDate = str(body.eventDate)
  const guests = typeof body.guests === 'number' ? body.guests : null
  const rows: [string, string][] = [
    ['Servizio', serviceName],
    ['Descrizione', str(body.description)],
    ['Budget indicativo', formatEuro(budget)],
    ['Tempistica', timingLabel(timing)],
    ['Data evento', eventDate || 'Non indicata'],
    ['Ospiti', guests !== null ? String(guests) : 'Non indicati'],
    ['Nome', str(body.name)],
    ['Email', str(body.email)],
    ['WhatsApp', str(body.whatsapp)],
  ]
  const subject = `Nuova richiesta preventivo — ${serviceName}`
  const text = ['Nuova richiesta di preventivo dal sito.', '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n')
  const html = `<h2>Nuova richiesta di preventivo</h2><table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><th align="left" valign="top" style="border-bottom:1px solid #ddd;white-space:nowrap">${esc(k)}</th><td style="border-bottom:1px solid #ddd">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`
  return { subject, text, html, replyTo: str(body.email) }
}

function contactMail(body: Record<string, unknown>): Mail {
  const rows: [string, string][] = [
    ['Nome', str(body.name)],
    ['Email', str(body.email)],
    ['Argomento', str(body.subject)],
    ['Messaggio', str(body.message)],
  ]
  const subject = `Nuovo messaggio dal sito — ${str(body.subject)}`
  const text = ['Nuovo messaggio dal modulo di contatto.', '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n')
  const html = `<h2>Nuovo messaggio dal modulo di contatto</h2><table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><th align="left" valign="top" style="border-bottom:1px solid #ddd;white-space:nowrap">${esc(k)}</th><td style="border-bottom:1px solid #ddd">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`
  return { subject, text, html, replyTo: str(body.email) }
}

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/contact', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()

  const kind = body.kind === 'preventivo' ? 'preventivo' : 'contatto'
  const errors = kind === 'preventivo' ? validateQuoteRequest(body) : validateContact(body)
  if (Object.keys(errors).length) return invalid(errors)

  const apiKey = c.env.RESEND_API_KEY
  if (!apiKey) {
    return c.json(
      { error: 'Il servizio email non è ancora configurato. Scrivi direttamente a ciao@micheladomizi.com.' },
      503,
    )
  }

  const mail = kind === 'preventivo' ? quoteMail(body) : contactMail(body)
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: c.env.CONTACT_FROM || DEFAULT_FROM,
        to: [c.env.CONTACT_TO || DEFAULT_TO],
        reply_to: mail.replyTo,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
      }),
    })
    if (!res.ok) {
      console.error('Resend error', res.status, await res.text().catch(() => ''))
      return c.json({ error: 'Non siamo riusciti a inviare la richiesta. Riprova o scrivi a ciao@micheladomizi.com.' }, 502)
    }
  } catch (e) {
    console.error('Resend fetch failed', e)
    return c.json({ error: 'Non siamo riusciti a inviare la richiesta. Riprova o scrivi a ciao@micheladomizi.com.' }, 502)
  }

  return c.json({ ok: true, reference: reference(kind === 'preventivo' ? 'PR' : 'MS'), kind }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Non trovato' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
