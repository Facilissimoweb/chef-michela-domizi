// Date di calendario come stringhe 'YYYY-MM-DD', calcolate in UTC così il
// risultato è lo stesso nel browser e nel Worker.

export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

export function parseISO(iso: string): Date | null {
  if (!ISO_DATE.test(iso)) return null
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  return date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? date : null
}

export function toISO(date: Date) {
  return date.toISOString().slice(0, 10)
}

export function todayISO(now = new Date()) {
  return toISO(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())))
}

export function addDays(iso: string, days: number) {
  const d = parseISO(iso)
  if (!d) return iso
  d.setUTCDate(d.getUTCDate() + days)
  return toISO(d)
}

export const MONTHS = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']
export const MONTHS_SHORT = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']
export const DAYS_SHORT = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab']

/** "ven 12 dic" */
export function formatShort(iso: string) {
  const d = parseISO(iso)
  if (!d) return ''
  return `${DAYS_SHORT[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS_SHORT[d.getUTCMonth()]}`
}

/** "12 dicembre 2026" */
export function formatLong(iso: string) {
  const d = parseISO(iso)
  if (!d) return ''
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}
