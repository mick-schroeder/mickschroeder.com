import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, fontProviders } from "astro/config"

export default defineConfig({
  site: "https://www.mickschroeder.com",
  trailingSlash: "always",
  fonts: [
    {
      name: "Inter Tight",
      cssVariable: "--font-inter-tight",
      provider: fontProviders.fontsource(),
      weights: ["400 800"],
      styles: ["normal"],
      fallbacks: ["Arial", "sans-serif"],
    },
  ],
  i18n: {
    locales: ["en", "ga"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", ga: "ga" } },
    }),
  ],
})
