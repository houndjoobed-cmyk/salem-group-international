import { db } from "@/db";
import { seoSettings } from "@/db/schema";
import { DEFAULT_SEO_SETTINGS } from "@/lib/seo/defaults";
import { SeoEditor } from "@/components/admin/seo-editor";

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
  let rows = await db.select().from(seoSettings).limit(1);
  if (!rows[0]) {
    const {
      siteUrl,
      defaultTitleFr,
      defaultTitleEn,
      defaultDescriptionFr,
      defaultDescriptionEn,
      keywordsFr,
      keywordsEn,
      ogTaglineFr,
      ogTaglineEn,
      googleVerification,
      bingVerification,
      yandexVerification,
      geoLatitude,
      geoLongitude,
      geoRegion,
      geoPlacename,
      serviceAreas,
      aiSummaryFr,
      aiSummaryEn,
      allowAiCrawlers,
    } = DEFAULT_SEO_SETTINGS;

    const inserted = await db
      .insert(seoSettings)
      .values({
        siteUrl,
        defaultTitleFr,
        defaultTitleEn,
        defaultDescriptionFr,
        defaultDescriptionEn,
        keywordsFr,
        keywordsEn,
        ogTaglineFr,
        ogTaglineEn,
        googleVerification,
        bingVerification,
        yandexVerification,
        geoLatitude,
        geoLongitude,
        geoRegion,
        geoPlacename,
        serviceAreas,
        aiSummaryFr,
        aiSummaryEn,
        allowAiCrawlers,
      })
      .returning();
    rows = inserted;
  }

  return <SeoEditor seo={rows[0]} />;
}
