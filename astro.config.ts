import { existsSync } from "node:fs"
import partytown from "@astrojs/partytown"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, envField, fontProviders } from "astro/config"

// Partytown is only added when analytics are on (GA4_MEASUREMENT_ID is set)
if (existsSync(".env")) process.loadEnvFile()
const analytics = Boolean(process.env["GA4_MEASUREMENT_ID"])

export default defineConfig({
  site: "https://www.mickschroeder.com",
  trailingSlash: "always",
  // Helvetica's stand-in where it isn't installed; served from this site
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
    locales: ["en"], // add "ga" with languages in src/i18n/config.ts
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  env: {
    schema: {
      // Google Analytics 4, e.g. G-XXXXXXXXXX. Unset builds without analytics.
      GA4_MEASUREMENT_ID: envField.string({
        context: "server",
        access: "public",
        optional: true,
      }),
    },
  },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    react(),
    sitemap(),
    ...(analytics
      ? [partytown({ config: { forward: ["dataLayer.push"] } })]
      : []),
  ],
})
