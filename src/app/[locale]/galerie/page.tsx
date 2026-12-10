import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getGalleryItems, getSeoSettings } from "@/lib/data/public";
import { localized } from "@/lib/i18n-helpers";
import { buildPageMetadata, getCanonicalBaseUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildGallerySchema,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/shared/page-banner";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return buildPageMetadata({
    locale,
    path: "/galerie",
    title: isEn
      ? "Construction & Precast Photo Gallery"
      : "Galerie Photo des Chantiers & Usine",
    description: isEn
      ? "Photos of SGI road paving, stormwater collectors, precast concrete production, and slipform curb extrusion sites across Benin."
      : "Photos de nos chantiers de voirie, pavage, collecteurs d'assainissement, préfabrication et extrusion béton au Bénin.",
    badge: isEn ? "GALLERY" : "GALERIE",
    imageUrl: "/images/chantiers/pavage-finition-paves-11cm.jpeg",
  });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("galleryPage");
  const tNav = await getTranslations("nav");

  const [items, seo] = await Promise.all([getGalleryItems(), getSeoSettings()]);
  const baseUrl = getCanonicalBaseUrl(seo);

  return (
    <>
      <JsonLd
        data={[
          buildGallerySchema(baseUrl, items, locale),
          buildBreadcrumbSchema(baseUrl, [
            { name: tNav("home"), path: `/${locale}` },
            { name: tNav("gallery"), path: `/${locale}/galerie` },
          ]),
        ]}
      />
      <PageBanner
        badge={t("badge")}
        title={t("title")}
        subtitle={t("subtitle")}
        breadcrumbCurrent={tNav("gallery")}
        homeLabel={tNav("home")}
        imageUrl="/images/chantiers/pavage-finition-paves-11cm.jpeg"
      />

      <section className="py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <GalleryGrid
            items={items.map((it) => ({
              id: it.id,
              imageUrl: it.imageUrl,
              caption: localized(it, "caption", locale),
              category: it.category,
            }))}
          />
        </div>
      </section>
    </>
  );
}
