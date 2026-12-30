import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: process.env.URL || "https://danielmoessner.netlify.app",
  integrations: [sitemap({ filter: (page) => !page.endsWith("/cv/print/") })],
  server: { port: 4888 },
  devToolbar: { enabled: false },
  redirects: {
    "/ueber-mich": "/#ueber-mich",
    "/ueber-uns": "/#ueber-mich",
    "/kontakt": "/#kontakt",
    "/portfolio": "/projekte/",
    "/referenzen": "/projekte/",
    "/lebenslauf": "/cv/",
    "/preise": "/#kontakt",
    "/leistungen": "/#leistungen",
    "/leistungen/cms-systeme": "/projekte/",
    "/cms-systeme": "/projekte/",
    "/leistungen/google-werbung": "/leistungen/google-ads/",
    "/google-ads": "/leistungen/google-ads/",
    "/was-macht-eine-gute-website-aus": "/hilfestellungen/was-macht-eine-gute-website-aus.pdf",
  },
});
