// Verbindungstest: fragt die öffentliche Versionsinfo von Odoo ab (kein API-Key nötig).
// Wird beim Build ausgeführt und ins statische HTML eingebacken.
export default defineEventHandler(async (event) => {
  const { odoo } = useRuntimeConfig(event)

  if (!odoo.url) {
    return { configured: false, ok: false, version: null }
  }

  try {
    const res = await $fetch<{ result?: { server_version?: string } }>(
      `${odoo.url.replace(/\/$/, '')}/web/webclient/version_info`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: { jsonrpc: '2.0', method: 'call', params: {} },
      },
    )
    return { configured: true, ok: true, version: res.result?.server_version ?? null }
  }
  catch {
    return { configured: true, ok: false, version: null }
  }
})
