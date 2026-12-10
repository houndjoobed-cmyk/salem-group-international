import { localized } from "@/lib/i18n-helpers";
import type { SeoSettingsData } from "@/lib/seo/defaults";
import { getCanonicalBaseUrl, toAbsoluteUrl } from "@/lib/seo/metadata";

interface OrganizationSettingsInput {
  companyName: string;
  sloganFr: string;
  sloganEn: string;
  phones: string[];
  emails: string[];
  addressFr: string;
  addressEn: string;
  postalBox: string;
  rccm: string;
  ifu: string;
  capital: string;
  whatsappUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
}

interface ServiceItemInput {
  slug: string;
  titleFr: string;
  titleEn: string;
  categoryFr: string;
  categoryEn: string;
  excerptFr: string;
  excerptEn: string;
  imageUrl?: string;
}

export function buildOrganizationSchema({
  settings,
  seo,
  services,
  locale,
}: {
  settings: OrganizationSettingsInput;
  seo: SeoSettingsData;
  services: ServiceItemInput[];
  locale: string;
}): Record<string, unknown> {
  const baseUrl = getCanonicalBaseUrl(seo);
  const isEn = locale === "en";

  const sameAs = [
    settings.facebookUrl,
    settings.linkedinUrl,
    settings.whatsappUrl,
  ]
    .map((u) => u?.trim())
    .filter((u): u is string => Boolean(u && /^https?:\/\//i.test(u)));

  const lat = Number.parseFloat(seo.geoLatitude);
  const lng = Number.parseFloat(seo.geoLongitude);

  return {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "Organization", "LocalBusiness"],
    "@id": `${baseUrl}/#organization`,
    name: "SALEM GROUP INTERNATIONAL",
    legalName: settings.companyName,
    alternateName: ["SGI", "SGI BTP", "Salem Group International SARL"],
    url: baseUrl,
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl}/logo-sgi-transparent.png`,
    },
    image: `${baseUrl}/logo-sgi.jpeg`,
    description: isEn ? seo.aiSummaryEn || seo.defaultDescriptionEn : seo.aiSummaryFr || seo.defaultDescriptionFr,
    slogan: isEn ? settings.sloganEn : settings.sloganFr,
    foundingDate: "2008",
    telephone: settings.phones[0] ?? "(+229) 01 95 71 95 62",
    email: settings.emails[0] ?? "salemgrpupinternational@gmail.com",
    taxID: settings.ifu,
    identifier: [
      {
        "@type": "PropertyValue",
        propertyID: "RCCM",
        value: settings.rccm,
      },
      {
        "@type": "PropertyValue",
        propertyID: "IFU",
        value: settings.ifu,
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: isEn ? settings.addressEn : settings.addressFr,
      postOfficeBoxNumber: settings.postalBox,
      addressLocality: "Abomey-Calavi",
      addressRegion: "Atlantique",
      addressCountry: "BJ",
    },
    ...(Number.isFinite(lat) && Number.isFinite(lng)
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: lat,
            longitude: lng,
          },
        }
      : {}),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    areaServed: seo.serviceAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    knowsAbout: [
      "Voirie et réseaux divers (VRD)",
      "Assainissement pluvial et collecteurs",
      "Extrusion béton par coffrage glissant",
      "Préfabrication béton industrielle",
      "Pavage et aménagement urbain",
      "Génie civil et travaux publics",
      "Slipform concrete extrusion",
      "Stormwater drainage infrastructure",
    ],
    sameAs: sameAs.length > 0 ? sameAs : undefined,
    hasOfferCatalog:
      services.length > 0
        ? {
            "@type": "OfferCatalog",
            name: isEn
              ? "Civil Engineering & Public Works Services"
              : "Métiers BTP & Génie Civil",
            itemListElement: services.map((s, idx) => ({
              "@type": "Offer",
              position: idx + 1,
              itemOffered: {
                "@type": "Service",
                name: isEn && s.titleEn ? s.titleEn : s.titleFr,
                description: isEn && s.excerptEn ? s.excerptEn : s.excerptFr,
                url: `${baseUrl}/${locale}/metiers/${s.slug}`,
              },
            })),
          }
        : undefined,
  };
}

export function buildWebSiteSchema({
  seo,
}: {
  seo: SeoSettingsData;
}): Record<string, unknown> {
  const baseUrl = getCanonicalBaseUrl(seo);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "SALEM GROUP INTERNATIONAL (SGI)",
    description: seo.defaultDescriptionFr,
    inLanguage: ["fr-BJ", "en"],
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(
  baseUrl: string,
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildFaqSchema(
  items: Array<{ questionFr: string; questionEn: string; answerFr: string; answerEn: string }>,
  locale: string
): Record<string, unknown> | null {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: localized(f as unknown as Record<string, unknown>, "question", locale),
      acceptedAnswer: {
        "@type": "Answer",
        text: localized(f as unknown as Record<string, unknown>, "answer", locale),
      },
    })),
  };
}

export function buildHowToSchema(
  steps: Array<{ stepNumber: string; titleFr: string; titleEn: string; textFr: string; textEn: string }>,
  locale: string
): Record<string, unknown> | null {
  if (steps.length === 0) return null;
  const isEn = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: isEn
      ? "SGI 4-Step Infrastructure Execution Methodology"
      : "Méthodologie d'exécution SGI en 4 étapes",
    description: isEn
      ? "From technical survey and precast/extrusion scheduling to strict quality control and turnkey handover."
      : "De l'étude technique et planification d'usine jusqu'au contrôle qualité rigoureux et à la livraison clé en main.",
    step: steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: localized(s as unknown as Record<string, unknown>, "title", locale),
      text: localized(s as unknown as Record<string, unknown>, "text", locale),
    })),
  };
}

export function buildServiceSchema(
  baseUrl: string,
  service: ServiceItemInput & { contentFr: string; contentEn: string },
  locale: string,
  seo: SeoSettingsData
): Record<string, unknown> {
  const isEn = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: isEn && service.titleEn ? service.titleEn : service.titleFr,
    serviceType:
      isEn && service.categoryEn ? service.categoryEn : service.categoryFr,
    description:
      isEn && service.excerptEn ? service.excerptEn : service.excerptFr,
    url: `${baseUrl}/${locale}/metiers/${service.slug}`,
    image: toAbsoluteUrl(baseUrl, service.imageUrl) ?? undefined,
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: seo.serviceAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
  };
}

export function buildProjectSchema(
  baseUrl: string,
  project: {
    slug: string;
    titleFr: string;
    titleEn: string;
    client: string;
    period: string;
    location: string;
    funder: string;
    descriptionFr: string;
    descriptionEn: string;
    coverUrl: string;
  },
  locale: string
): Record<string, unknown> {
  const isEn = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: isEn && project.titleEn ? project.titleEn : project.titleFr,
    description:
      isEn && project.descriptionEn
        ? project.descriptionEn
        : project.descriptionFr,
    url: `${baseUrl}/${locale}/references/${project.slug}`,
    image: toAbsoluteUrl(baseUrl, project.coverUrl) ?? undefined,
    temporalCoverage: project.period,
    locationCreated: {
      "@type": "Place",
      name: project.location,
    },
    creator: {
      "@id": `${baseUrl}/#organization`,
    },
    sponsor: project.funder
      ? { "@type": "Organization", name: project.funder }
      : undefined,
    sourceOrganization: {
      "@type": "Organization",
      name: project.client,
    },
  };
}

export function buildArticleSchema(
  baseUrl: string,
  post: {
    slug: string;
    titleFr: string;
    titleEn: string;
    excerptFr: string;
    excerptEn: string;
    coverUrl: string;
    publishedAt: Date;
  },
  locale: string
): Record<string, unknown> {
  const isEn = locale === "en";
  const imageAbs =
    toAbsoluteUrl(baseUrl, post.coverUrl) ?? `${baseUrl}/logo-sgi.jpeg`;
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: isEn && post.titleEn ? post.titleEn : post.titleFr,
    description: isEn && post.excerptEn ? post.excerptEn : post.excerptFr,
    image: [imageAbs],
    datePublished: post.publishedAt.toISOString(),
    dateModified: post.publishedAt.toISOString(),
    inLanguage: isEn ? "en" : "fr-BJ",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/${locale}/actualites/${post.slug}`,
    },
    author: {
      "@id": `${baseUrl}/#organization`,
    },
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  };
}

export function buildGallerySchema(
  baseUrl: string,
  items: Array<{ imageUrl: string; captionFr: string; captionEn: string }>,
  locale: string
): Record<string, unknown> {
  const isEn = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: isEn
      ? "SGI Construction & Infrastructure Photo Gallery"
      : "Galerie photo des chantiers SALEM GROUP INTERNATIONAL",
    url: `${baseUrl}/${locale}/galerie`,
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
    associatedMedia: items.slice(0, 30).map((item) => ({
      "@type": "ImageObject",
      contentUrl: toAbsoluteUrl(baseUrl, item.imageUrl) ?? item.imageUrl,
      caption: isEn && item.captionEn ? item.captionEn : item.captionFr,
    })),
  };
}

export function buildAboutPageSchema(
  baseUrl: string,
  team: Array<{
    name: string;
    roleFr: string;
    roleEn: string;
    qualificationFr: string;
    qualificationEn: string;
  }>,
  locale: string
): Record<string, unknown> {
  const isEn = locale === "en";
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: isEn
      ? "About SALEM GROUP INTERNATIONAL"
      : "À propos de SALEM GROUP INTERNATIONAL",
    url: `${baseUrl}/${locale}/a-propos`,
    mainEntity: {
      "@id": `${baseUrl}/#organization`,
    },
    mentions: team.map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: isEn && m.roleEn ? m.roleEn : m.roleFr,
      description:
        isEn && m.qualificationEn ? m.qualificationEn : m.qualificationFr,
      worksFor: {
        "@id": `${baseUrl}/#organization`,
      },
    })),
  };
}

export function buildTypedWebPageSchema({
  type,
  name,
  description,
  url,
  locale,
  baseUrl,
}: {
  type: "CollectionPage" | "Blog" | "ContactPage";
  name: string;
  description: string;
  url: string;
  locale: string;
  baseUrl: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url,
    inLanguage: locale === "en" ? "en" : "fr-BJ",
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": `${baseUrl}/#organization` },
  };
}
