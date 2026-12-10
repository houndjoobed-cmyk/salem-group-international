import type { Metadata } from "next";
import { getSeoSettings } from "@/lib/data/public";
import type { SeoSettingsData } from "@/lib/seo/defaults";

export function getCanonicalBaseUrl(seo?: Pick<SeoSettingsData, "siteUrl"> | null): string {
  const raw =
    seo?.siteUrl?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://sgi.bj";
  const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProto.replace(/\/+$/, "");
}

export function toAbsoluteUrl(baseUrl: string, pathOrUrl?: string | null): string | null {
  if (!pathOrUrl) return null;
  const trimmed = pathOrUrl.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${baseUrl}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
}

export function buildOgImageUrl(
  baseUrl: string,
  params: {
    title: string;
    badge?: string;
    subtitle?: string;
    locale?: string;
  }
): string {
  const sp = new URLSearchParams();
  sp.set("title", params.title.slice(0, 140));
  if (params.badge) sp.set("badge", params.badge.slice(0, 60));
  if (params.subtitle) sp.set("subtitle", params.subtitle.slice(0, 160));
  if (params.locale) sp.set("locale", params.locale);
  return `${baseUrl}/api/og?${sp.toString()}`;
}

export interface PageMetadataInput {
  locale: string;
  path?: string;
  title?: string;
  description?: string;
  badge?: string;
  subtitle?: string;
  imageUrl?: string | null;
  type?: "website" | "article";
  publishedTime?: Date | string;
  keywords?: string[];
  absoluteTitle?: boolean;
}

export async function buildPageMetadata(
  input: PageMetadataInput
): Promise<Metadata> {
  const seo = await getSeoSettings();
  const baseUrl = getCanonicalBaseUrl(seo);
  const locale = input.locale === "en" ? "en" : "fr";
  const rawPath = input.path ?? "";
  const normPath =
    rawPath === "" || rawPath === "/"
      ? ""
      : rawPath.startsWith("/")
        ? rawPath.replace(/\/+$/, "")
        : `/${rawPath.replace(/\/+$/, "")}`;

  const defaultTitle =
    locale === "en" ? seo.defaultTitleEn : seo.defaultTitleFr;
  const defaultDesc =
    locale === "en" ? seo.defaultDescriptionEn : seo.defaultDescriptionFr;

  const pageTitle = input.title?.trim() || defaultTitle;
  const fullTitle =
    input.absoluteTitle ||
    pageTitle.includes("SALEM GROUP INTERNATIONAL") ||
    pageTitle.includes("SGI")
      ? pageTitle
      : `${pageTitle} | SALEM GROUP INTERNATIONAL`;

  const description = (input.description?.trim() || defaultDesc).slice(0, 320);

  const canonicalUrl = `${baseUrl}/${locale}${normPath}`;
  const frUrl = `${baseUrl}/fr${normPath}`;
  const enUrl = `${baseUrl}/en${normPath}`;

  const baseKeywords = (locale === "en" ? seo.keywordsEn : seo.keywordsFr)
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  const mergedKeywords = Array.from(
    new Set([...(input.keywords ?? []), ...baseKeywords])
  );

  const ogUrl = buildOgImageUrl(baseUrl, {
    title: pageTitle,
    badge:
      input.badge ||
      (locale === "en"
        ? "SALEM GROUP INTERNATIONAL"
        : "SALEM GROUP INTERNATIONAL"),
    subtitle:
      input.subtitle ||
      (locale === "en" ? seo.ogTaglineEn : seo.ogTaglineFr),
    locale,
  });

  const images: NonNullable<Metadata["openGraph"]>["images"] = [
    {
      url: ogUrl,
      width: 1200,
      height: 630,
      alt: pageTitle,
    },
  ];

  const coverAbs = toAbsoluteUrl(baseUrl, input.imageUrl);
  if (coverAbs && !coverAbs.endsWith(".svg")) {
    images.push({
      url: coverAbs,
      alt: pageTitle,
    });
  }

  const verificationOther: Record<string, string> = {};
  if (seo.bingVerification.trim()) {
    verificationOther["msvalidate.01"] = seo.bingVerification.trim();
  }
  if (seo.yandexVerification.trim()) {
    verificationOther["yandex-verification"] = seo.yandexVerification.trim();
  }

  const geoPos =
    seo.geoLatitude.trim() && seo.geoLongitude.trim()
      ? `${seo.geoLatitude.trim()};${seo.geoLongitude.trim()}`
      : "";

  const otherMeta: Record<string, string> = {};
  if (seo.geoRegion.trim()) otherMeta["geo.region"] = seo.geoRegion.trim();
  if (seo.geoPlacename.trim()) {
    otherMeta["geo.placename"] = seo.geoPlacename.trim();
  }
  if (geoPos) {
    otherMeta["geo.position"] = geoPos;
    otherMeta["ICBM"] = `${seo.geoLatitude.trim()}, ${seo.geoLongitude.trim()}`;
  }

  const publishedIso =
    input.publishedTime instanceof Date
      ? input.publishedTime.toISOString()
      : typeof input.publishedTime === "string"
        ? input.publishedTime
        : undefined;

  return {
    metadataBase: new URL(baseUrl),
    title: fullTitle,
    description,
    keywords: mergedKeywords.length > 0 ? mergedKeywords : undefined,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        fr: frUrl,
        en: enUrl,
        "x-default": frUrl,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: "SALEM GROUP INTERNATIONAL",
      locale: locale === "en" ? "en_US" : "fr_BJ",
      alternateLocale: locale === "en" ? ["fr_BJ", "fr_FR"] : ["en_US", "en_GB"],
      type: input.type === "article" ? "article" : "website",
      publishedTime: input.type === "article" ? publishedIso : undefined,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification:
      seo.googleVerification.trim() || Object.keys(verificationOther).length > 0
        ? {
            google: seo.googleVerification.trim() || undefined,
            other:
              Object.keys(verificationOther).length > 0
                ? verificationOther
                : undefined,
          }
        : undefined,
    other: Object.keys(otherMeta).length > 0 ? otherMeta : undefined,
  };
}
