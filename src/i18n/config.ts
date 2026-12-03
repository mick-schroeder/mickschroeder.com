import en from "../locales/en/common.json"
import ga from "../locales/ga/common.json"

// Keep in step with i18n.locales in astro.config.ts and the folders in
// src/pages (one per language other than English)
export const languages = ["en", "ga"] as const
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

/** The page's language, from Astro.currentLocale */
export function getLanguage(locale: string | undefined): Language {
  return languages.includes(locale as Language)
    ? (locale as Language)
    : defaultLanguage
}

/** A page's path without its language prefix: /ga/terms/ is /terms/ */
export function pathWithoutLanguage(pathname: string, lang: Language) {
  if (lang === defaultLanguage) return pathname
  return pathname.slice(lang.length + 1) || "/"
}
