// Seite A: www.habitusplus.ch
export default defineNuxtConfig({
  extends: ["../../layers/base"],
  compatibilityDate: "2025-07-15",

  css: ["~/assets/css/main.css"],

  runtimeConfig: {
    public: {
      // Adresse, an die das Kontaktformular sendet (z. B. ein PHP-Skript auf green.ch).
      // Leer = Formular ist noch nicht angebunden.
      contactEndpoint: "",
    },
  },

  app: {
    head: {
      title: "Home",
      titleTemplate: "%s | HABITUSplus",
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    },
  },
});
