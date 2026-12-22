/** Formatta un numero come euro italiano: 1.250 €. */
export function formatEuro(n: number) {
  return `${Math.round(n).toLocaleString('it-IT')} €`
}

/** Etichetta della tempistica: da 1 settimana a 1 anno. */
export function timingLabel(weeks: number) {
  if (weeks <= 1) return 'Tra 1 settimana'
  if (weeks < 5) return `Tra ${weeks} settimane`
  if (weeks >= 52) return 'Tra 1 anno'
  const months = Math.round(weeks / 4.345)
  return months === 1 ? 'Tra circa 1 mese' : `Tra circa ${months} mesi`
}
