// Gemeinsamer Layer: Odoo-Client, geteilte Komponenten und Basis-Einstellungen
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  // Nur serverseitig verfügbar, wird beim Build (nuxt generate) benutzt.
  // Werte kommen aus NUXT_ODOO_URL, NUXT_ODOO_DB, NUXT_ODOO_API_KEY.
  runtimeConfig: {
    odoo: {
      url: '',
      db: '',
      apiKey: '',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'de-CH' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },

  devtools: { enabled: true },
})
