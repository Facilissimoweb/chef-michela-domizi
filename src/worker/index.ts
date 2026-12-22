import { Hono } from 'hono'

import { handleContact } from '../server/contact'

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

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/contact', (c) => handleContact(c.req.raw, c.env))

app.all('/api/*', (c) => c.json({ error: 'Non trovato' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
