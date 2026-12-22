export type ApiResult<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> }

const NETWORK_ERROR = 'Non riusciamo a raggiungere il server. Controlla la connessione e riprova.'
const GENERIC_ERROR = 'Qualcosa non ha funzionato. Riprova tra poco.'

/** Invia JSON a una rotta del worker e normalizza la risposta. */
export async function postJson<T = unknown>(url: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) {
      return {
        ok: false,
        error: typeof json.error === 'string' ? json.error : GENERIC_ERROR,
        fieldErrors: (json.fieldErrors as Record<string, string>) ?? undefined,
      }
    }
    return { ok: true, data: json as T }
  } catch {
    return { ok: false, error: NETWORK_ERROR }
  }
}
