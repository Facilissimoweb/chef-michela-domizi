// Funzione serverless per Vercel: stessa logica del Worker Cloudflare.
// Le variabili RESEND_API_KEY, CONTACT_TO e CONTACT_FROM si impostano nelle
// impostazioni del progetto Vercel (Settings → Environment Variables).
import { handleContact } from '../src/server/contact'

declare const process: { env: Record<string, string | undefined> }

export async function POST(request: Request): Promise<Response> {
  return handleContact(request, {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO: process.env.CONTACT_TO,
    CONTACT_FROM: process.env.CONTACT_FROM,
  })
}
