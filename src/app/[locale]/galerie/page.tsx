import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getGalleryItems } from "@/lib/data/public";
import { localized } from "@/lib/i18n-helpers";
import { PageBanner } from "@/components/shared/page-banner";
import { GalleryGrid } from "@/components/gallery/gallery-grid";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === "en"
        ? "Gallery | SALEM GROUP INTERNATIONAL"
        : "Galerie des chantiers | SALEM GROUP INTERNATIONAL",
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("galleryPage");
  const tNav = await getTranslations("nav");

  const items = await getGalleryItems();

  return (
    <>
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
