// The language menu in the header. Each language is a link to this page in that
// language. The same in mickschroeder.com and potatogame.mickschroeder.com.
import { IE, US } from "country-flag-icons/react/3x2"
import { CheckIcon, LanguagesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Language } from "@/i18n/config"

// SVG flags: Windows has no flag emojis
const names = {
  en: { name: "English", Flag: US },
  ga: { name: "Gaeilge", Flag: IE },
} satisfies Record<Language, unknown>

interface Props {
  current: Language
  /** This page in each language. */
  links: { lang: Language; href: string }[]
  /** "Select language", in the page's language. */
  label: string
}

export function LanguageMenu({ current, links, label }: Props) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            aria-label={`${label}: ${names[current].name}`}
          />
        }
      >
        <LanguagesIcon data-icon="inline-start" aria-hidden="true" />
        {current.toUpperCase()}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{label}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {links.map(({ lang, href }) => {
            const { name, Flag } = names[lang]
            return (
              <DropdownMenuItem
                key={lang}
                render={
                  <a
                    href={href}
                    lang={lang}
                    hrefLang={lang}
                    aria-current={lang === current ? "page" : undefined}
                  />
                }
              >
                <Flag aria-hidden="true" className="h-3.5 w-auto" />
                {name}
                {lang === current && (
                  <CheckIcon className="ml-auto" aria-hidden="true" />
                )}
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
