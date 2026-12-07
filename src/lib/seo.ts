import { OWNER } from "@/components/site/network"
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
  | "applicationCategory"
  | "operatingSystem"
>

export const organizationId = (siteUrl: string) =>
  `${siteUrl.replace(/\/$/, "")}/#organization`

export function buildSoftwareJsonLd(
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
    const url = liveUrl || repoLink || base
    const icon = project.icon || ""
    const absoluteImage = new URL(resolveProjectAsset(icon).src, `${base}/`)
      .href
    const sameAs = [
      ...new Set([
        ...links,
        ...(repoLink ? [repoLink] : []),
        ...(liveUrl ? [liveUrl] : []),
      ]),
    ].filter((link) => link !== url)
    const common = {
      name: project.title,
      description: project.description,
      url,
      author: { "@id": organizationId(base) },
      image: absoluteImage,
      ...(sameAs.length ? { sameAs } : {}),
    }
    if (project.applicationCategory)
      return {
        "@type": "SoftwareApplication",
        ...common,
        applicationCategory: project.applicationCategory,
        operatingSystem: project.operatingSystem,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }
    return {
      "@type": "SoftwareSourceCode",
      ...common,
      codeRepository: repoLink,
      programmingLanguage: project.language,
      license: project.license,
    }
  })
}

export function buildOrganizationJsonLd(
  site: SiteConfig,
  siteUrl: string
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
      email: OWNER.support,
    },
    founder: buildPersonJsonLd(site),
  }
}

function buildPersonJsonLd(site: SiteConfig): Record<string, unknown> {
  const sameAs = [
    site.social.twitter
      ? `https://x.com/${site.social.twitter.replace(/^@/, "")}`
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
    alumniOf: (site.person?.alumniOf || []).map((a) => ({
      "@type": "EducationalOrganization",
      name: a.name,
      url: a.url,
    })),
  }
}
