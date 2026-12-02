import en from "../locales/en/common.json"
import ga from "../locales/ga/common.json"

// Published languages. Irish (ga) is drafted in src/locales/ga and
// src/data/*/ga.json but stays off until the translation is checked; to turn
// it on, add "ga" here and to i18n.locales in astro.config.ts, add
// src/pages/[lang]/ routes, and build links with astro:i18n.
export const languages = ["en"] as const
export type Language = (typeof languages)[number]
export const defaultLanguage: Language = "en"

export type TranslationKey = keyof typeof en
export type Dictionary = Record<TranslationKey, string>

const dictionaries: Record<string, Dictionary> = {
  en,
  ga,
}

export function getDictionary(lang: string | undefined | null): Dictionary {
  if (!lang) return en
  const match = languages.includes(lang as Language)
    ? (lang as Language)
    : defaultLanguage
  return dictionaries[match] ?? en
}
