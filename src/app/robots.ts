import type { MetadataRoute } from "next";
import { getSeoSettings } from "@/lib/data/public";
import { getCanonicalBaseUrl } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const seo = await getSeoSettings();
  const baseUrl = getCanonicalBaseUrl(seo);

  const aiRules: MetadataRoute.Robots["rules"] = AI_CRAWLERS.map((agent) =>
    seo.allowAiCrawlers
      ? { userAgent: agent, allow: "/" }
      : { userAgent: agent, disallow: "/" }
  );

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/og", "/llms.txt", "/llms-full.txt"],
        disallow: ["/api"],
      },
      ...aiRules,
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
