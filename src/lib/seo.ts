import { resolveProjectAsset } from "@/lib/project-assets"
import type { Project } from "@/data/projects"
import { linkedinUrl, type SiteConfig } from "@/config/site"

export type SoftwareProject = Pick<
  Project,
  | "title"
  | "description"
  | "icon"
  | "links"
  | "repo"
  | "homepage"
  | "language"
  | "license"
>

/** The company's node id, for other nodes to point at */
export const organizationId = (siteUrl: string) =>
  `${siteUrl.replace(/\/$/, "")}/#organization`

export function buildSoftwareSourceCodeJsonLd(
  projects: SoftwareProject[],
  siteUrl: string
): Record<string, unknown>[] {
  const base = siteUrl.replace(/\/$/, "")
  return (projects || []).map((project) => {
    const links = Array.isArray(project.links)
      ? project.links.map((link) => link.url)
      : []
    const repoLink = project.repo || undefined
    const liveUrl = project.homepage || undefined
    const icon = project.icon || ""
    const absoluteImage = new URL(resolveProjectAsset(icon).src, `${base}/`)
      .href
    const sameAs = [
      ...new Set([
        ...links,
        ...(repoLink ? [repoLink] : []),
        ...(liveUrl ? [liveUrl] : []),
      ]),
    ]
    return {
      "@type": "SoftwareSourceCode",
      name: project.title,
      description: project.description,
      url: liveUrl || repoLink || base,
      codeRepository: repoLink,
      programmingLanguage: project.language,
      license: project.license,
      author: { "@id": organizationId(base) },
      image: absoluteImage,
      sameAs,
    }
  })
}

/** The company, with its founder */
export function buildOrganizationJsonLd(
  site: SiteConfig,
  siteUrl: string,
  languages: readonly string[]
): Record<string, unknown> {
  const base = siteUrl.replace(/\/$/, "")
  return {
    "@type": "Organization",
    "@id": organizationId(base),
    name: site.organization.name,
    legalName: site.organization.legalName,
    url: base,
    logo: `${base}${site.organization.logo}`,
    email: site.social.email,
    sameAs: [`https://github.com/${site.social.github}`],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.social.support,
    },
    founder: buildPersonJsonLd(site, languages),
  }
}

function buildPersonJsonLd(
  site: SiteConfig,
  languages: readonly string[]
): Record<string, unknown> {
  const langName: Record<string, string> = { en: "English", ga: "Irish" }
  const sameAs = [
    site.social.twitter
      ? `https://twitter.com/${site.social.twitter.replace(/^@/, "")}`
      : undefined,
    site.social.github ? `https://github.com/${site.social.github}` : undefined,
    site.social.linkedin ? linkedinUrl : undefined,
  ].filter(Boolean)

  return {
    "@type": "Person",
    name: site.person?.fullName || site.author || site.title,
    givenName: site.person?.givenName,
    familyName: site.person?.familyName,
    alternateName: site.person?.alternateName,
    jobTitle: site.person?.jobTitle,
    sameAs,
    knowsLanguage: languages.map((lng) => langName[lng] || lng),
    alumniOf: (site.person?.alumniOf || []).map((a) => ({
      "@type": "EducationalOrganization",
      name: a.name,
      url: a.url,
    })),
  }
}
