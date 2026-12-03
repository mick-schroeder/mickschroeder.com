export const siteConfig = {
  title: "mick schroeder",
  description:
    "An indie software company making apps for healthcare, research and fun.",
  siteUrl: "https://www.mickschroeder.com",
  author: "Mick Schroeder",
  image: "/images/og-card.png",
  imageWidth: 1200,
  imageHeight: 630,
  social: {
    twitter: "@mick_schroeder",
    github: "mick-schroeder",
    linkedin: "schroedermick",
    email: "contact@mickschroeder.com",
    support: "support@mickschroeder.com",
  },
  organization: {
    name: "mick schroeder",
    legalName: "Mick Schroeder, LLC",
    logo: "/images/icon.png",
  },
  person: {
    fullName: "Mick Schroeder, Pharm.D.",
    givenName: "Michael",
    familyName: "Schroeder",
    alternateName: "Mick",
    jobTitle: "Informatics Pharmacist",
    alumniOf: [
      { name: "Trinity College Dublin", url: "https://www.tcd.ie/" },
      {
        name: "Philadelphia College of Pharmacy",
        url: "https://www.sju.edu/departments/philadelphia-college-pharmacy",
      },
    ],
  },
} as const

export const linkedinUrl = `https://www.linkedin.com/in/${siteConfig.social.linkedin}/`

export type SiteConfig = typeof siteConfig
