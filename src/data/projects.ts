import type { Language } from "../i18n/config"
import en from "./projects/en.json"
import ga from "./projects/ga.json"

export const projectGroups = ["health", "fun"] as const
export type ProjectGroup = (typeof projectGroups)[number]
export type ProjectLink = { label: string; url: string }
export type Project = {
  slug: string
  title: string
  /** A few words under the title */
  tagline: string
  description: string
  /** Which heading it's listed under on the home page */
  group: ProjectGroup
  icon: string
  screenshot?: string
  links: ProjectLink[]
  repo?: string
  homepage?: string
  language?: string
  license?: string
}

// The JSON's types are loose (a missing field or "group" as any string still
// fits the cast), so getProjects checks each project and fails the build
const projectMap: Record<string, Project[]> = {
  en: en as Project[],
  ga: ga as Project[],
}

export function getProjects(lang: Language): Project[] {
  const projects = projectMap[lang] ?? projectMap["en"]!
  for (const project of projects) checkProject(project, lang)
  return projects
}

const required = ["slug", "title", "tagline", "description", "icon"] as const

function checkProject(project: Project, lang: string) {
  const name = `${lang} project "${project.title ?? project.slug}"`
  for (const key of required)
    if (typeof project[key] !== "string" || !project[key])
      throw new Error(`${name} needs a "${key}"`)
  if (!projectGroups.includes(project.group))
    throw new Error(`${name} has unknown group "${project.group}"`)
  if (!Array.isArray(project.links)) throw new Error(`${name} needs "links"`)
}
