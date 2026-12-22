// Controlli condivisi tra i moduli (feedback immediato) e il Worker (fonte di
// verità). Ogni funzione restituisce una mappa campo → messaggio; vuota = valido.

import { CONTACT, REQUEST_PAGE, SERVICES } from '../content'
import { addDays, parseISO, todayISO } from './dates'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s().-]{7,20}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

function checkName(errors: FieldErrors, body: Record<string, unknown>) {
  const name = str(body.name)
  if (!name) errors.name = 'Scrivi il tuo nome.'
  else if (name.length > 80) errors.name = 'Tieni il nome sotto gli 80 caratteri.'
}

function checkEmail(errors: FieldErrors, body: Record<string, unknown>) {
  const email = str(body.email)
  if (!email) errors.email = 'Aggiungi un’email per ricevere la risposta.'
  else if (!EMAIL.test(email)) errors.email = 'Questo indirizzo email non sembra corretto.'
}

function checkPhone(errors: FieldErrors, body: Record<string, unknown>, key: string, label: string, required = false) {
  const phone = str(body[key])
  if (!phone) {
    if (required) errors[key] = `Aggiungi il tuo numero ${label}.`
    return
  }
  if (!PHONE.test(phone)) errors[key] = 'Usa cifre, spazi e un eventuale +.'
}

function checkEventDate(errors: FieldErrors, value: unknown) {
  const iso = str(value)
  if (!iso) return
  if (!parseISO(iso)) {
    errors.eventDate = 'Questa data non è una data reale.'
    return
  }
  const today = todayISO()
  if (iso < addDays(today, -1)) errors.eventDate = 'La data è già passata.'
  else if (iso > addDays(today, 730)) errors.eventDate = 'Accettiamo richieste fino a due anni in anticipo.'
}

export type ContactKind = 'contatto' | 'preventivo'

/** Modulo di contatto semplice (/contatti). */
export function validateContact(body: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  checkName(errors, body)
  checkEmail(errors, body)
  if (!CONTACT.subjects.includes(str(body.subject))) errors.subject = 'Scegli un argomento.'
  const message = str(body.message)
  if (message.length < 10) errors.message = 'Racconta qualcosa in più (almeno 10 caratteri).'
  else if (message.length > 2000) errors.message = 'Tieni il messaggio sotto i 2.000 caratteri.'
  if (body.privacy !== true) errors.privacy = 'Accetta l’informativa privacy per inviare il messaggio.'
  return errors
}

/** Modulo di richiesta preventivo (/preventivo). */
export function validateQuoteRequest(body: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (!SERVICES.some((s) => s.slug === body.service)) errors.service = 'Scegli un servizio.'
  const description = str(body.description)
  if (description.length < 10) errors.description = 'Descrivi il tuo evento (almeno 10 caratteri).'
  else if (description.length > 2000) errors.description = 'Tieni la descrizione sotto i 2.000 caratteri.'
  const budget = body.budget
  if (typeof budget !== 'number' || !Number.isFinite(budget) || budget < REQUEST_PAGE.budget.min || budget > REQUEST_PAGE.budget.max) {
    errors.budget = `Scegli un budget tra ${REQUEST_PAGE.budget.min} € e ${REQUEST_PAGE.budget.max} €.`
  }
  const timing = body.timing
  if (typeof timing !== 'number' || !Number.isInteger(timing) || timing < REQUEST_PAGE.timing.min || timing > REQUEST_PAGE.timing.max) {
    errors.timing = 'Scegli una tempistica tra una settimana e un anno.'
  }
  checkName(errors, body)
  checkEmail(errors, body)
  checkPhone(errors, body, 'whatsapp', 'WhatsApp', true)
  checkEventDate(errors, body.eventDate)
  const guests = body.guests
  if (guests !== undefined && guests !== null && guests !== '') {
    if (typeof guests !== 'number' || !Number.isInteger(guests) || guests < 1 || guests > 1000) {
      errors.guests = 'Indica il numero di ospiti.'
    }
  }
  if (body.privacy !== true) errors.privacy = 'Accetta l’informativa privacy per inviare la richiesta.'
  return errors
}
