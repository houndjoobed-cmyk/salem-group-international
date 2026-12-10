import type { MetadataRoute } from "next";
import {
  getPublishedPosts,
  getPublishedProjects,
  getPublishedServices,
  getSeoSettings,
} from "@/lib/data/public";
import { getCanonicalBaseUrl, toAbsoluteUrl } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

const STATIC_PATHS = [
  "",
  "/a-propos",
  "/metiers",
  "/references",
  "/galerie",
  "/actualites",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const seo = await getSeoSettings();
  const baseUrl = getCanonicalBaseUrl(seo);
  const locales = ["fr", "en"] as const;
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const p of STATIC_PATHS) {
      entries.push({
        url: `${baseUrl}/${locale}${p}`,
        lastModified: now,
        changeFrequency: p === "" || p === "/actualites" ? "weekly" : "monthly",
        priority: p === "" ? 1 : p === "/metiers" || p === "/references" ? 0.9 : 0.8,
        alternates: {
          languages: {
            fr: `${baseUrl}/fr${p}`,
            en: `${baseUrl}/en${p}`,
          },
        },
      });
    }
  }

  try {
    const [services, projects, posts] = await Promise.all([
      getPublishedServices(),
      getPublishedProjects(),
      getPublishedPosts(),
    ]);

    for (const locale of locales) {
      for (const s of services) {
        const img = toAbsoluteUrl(baseUrl, s.imageUrl);
        entries.push({
          url: `${baseUrl}/${locale}/metiers/${s.slug}`,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.8,
          alternates: {
            languages: {
              fr: `${baseUrl}/fr/metiers/${s.slug}`,
              en: `${baseUrl}/en/metiers/${s.slug}`,
            },
          },
          images: img ? [img] : undefined,
        });
      }

      for (const pr of projects) {
        const img = toAbsoluteUrl(baseUrl, pr.coverUrl);
        entries.push({
          url: `${baseUrl}/${locale}/references/${pr.slug}`,
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.75,
          alternates: {
            languages: {
              fr: `${baseUrl}/fr/references/${pr.slug}`,
              en: `${baseUrl}/en/references/${pr.slug}`,
            },
          },
          images: img ? [img] : undefined,
        });
      }

      for (const post of posts) {
        const img = toAbsoluteUrl(baseUrl, post.coverUrl);
        entries.push({
          url: `${baseUrl}/${locale}/actualites/${post.slug}`,
          lastModified: post.publishedAt,
          changeFrequency: "monthly",
          priority: 0.65,
          alternates: {
            languages: {
              fr: `${baseUrl}/fr/actualites/${post.slug}`,
              en: `${baseUrl}/en/actualites/${post.slug}`,
            },
          },
          images: img ? [img] : undefined,
        });
      }
    }
  } catch {
    // Allow build cleanly when DB isn't reachable
  }

  return entries;
}
