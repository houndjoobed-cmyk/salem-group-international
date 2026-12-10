import { NextRequest } from "next/server";
import { renderSgiOgImage } from "@/lib/seo/og-card";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const locale = sp.get("locale") === "en" ? "en" : "fr";
  const title =
    sp.get("title") ||
    (locale === "en"
      ? "Civil Engineering, Roads & Concrete Extrusion"
      : "Voirie, Assainissement & Extrusion Béton");
  const badge = sp.get("badge") || "SALEM GROUP INTERNATIONAL";
  const subtitle = sp.get("subtitle") || undefined;

  const response = renderSgiOgImage({ title, badge, subtitle, locale });
  response.headers.set(
    "Cache-Control",
    "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800"
  );
  return response;
}
