import type { H3Event } from 'h3'

/**
 * Kleiner Client für die Odoo-JSON-2-API (Odoo 19).
 * Aufruf: POST {url}/json/2/{model}/{method} mit Bearer-API-Key.
 * Läuft nur auf dem Server bzw. beim statischen Build, der Key landet nie im Browser.
 */
export async function odooCall<T = unknown>(
  event: H3Event,
  model: string,
  method: string,
  params: Record<string, unknown> = {},
): Promise<T> {
  const { odoo } = useRuntimeConfig(event)

  if (!odoo.url || !odoo.apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Odoo ist nicht konfiguriert (NUXT_ODOO_URL / NUXT_ODOO_API_KEY fehlen)',
    })
  }

  const headers: Record<string, string> = {
    'Authorization': `bearer ${odoo.apiKey}`,
    'Content-Type': 'application/json; charset=utf-8',
  }
  if (odoo.db) headers['X-Odoo-Database'] = odoo.db

  return await $fetch<T>(`${odoo.url.replace(/\/$/, '')}/json/2/${model}/${method}`, {
    method: 'POST',
    headers,
    body: params,
  })
}

/** Kurzform für search_read, z. B. odooSearchRead(event, 'res.partner', [['is_company', '=', true]], ['name']) */
export function odooSearchRead<T = Record<string, unknown>>(
  event: H3Event,
  model: string,
  domain: unknown[] = [],
  fields: string[] = [],
  options: { limit?: number, offset?: number, order?: string } = {},
): Promise<T[]> {
  return odooCall<T[]>(event, model, 'search_read', { domain, fields, ...options })
}
