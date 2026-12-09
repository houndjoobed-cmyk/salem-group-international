import type { MetadataRoute } from "next";
import {
  getPublishedPosts,
  getPublishedProjects,
  getPublishedServices,
} from "@/lib/data/public";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://salemgroup.bj";
  const locales = ["fr", "en"];
  const staticPaths = [
    "",
    "/a-propos",
    "/metiers",
    "/references",
    "/galerie",
    "/actualites",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const p of staticPaths) {
      entries.push({
        url: `${baseUrl}/${locale}${p}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: p === "" ? 1 : 0.8,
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
        entries.push({
          url: `${baseUrl}/${locale}/metiers/${s.slug}`,
          lastModified: new Date(),
          priority: 0.7,
        });
      }
      for (const pr of projects) {
        entries.push({
          url: `${baseUrl}/${locale}/references/${pr.slug}`,
          lastModified: new Date(),
          priority: 0.7,
        });
      }
      for (const post of posts) {
        entries.push({
          url: `${baseUrl}/${locale}/actualites/${post.slug}`,
          lastModified: post.publishedAt,
          priority: 0.6,
        });
      }
    }
  } catch {
    // Allow build without DB connectivity if env is unavailable at build time
  }

  return entries;
}
