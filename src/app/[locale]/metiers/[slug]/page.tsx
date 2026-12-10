import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  getPublishedServices,
  getSeoSettings,
  getServiceBySlug,
} from "@/lib/data/public";
import { localized } from "@/lib/i18n-helpers";
import { buildPageMetadata, getCanonicalBaseUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/shared/page-banner";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service | SGI" };
  return buildPageMetadata({
    locale,
    path: `/metiers/${slug}`,
    title: localized(service, "title", locale),
    description: localized(service, "excerpt", locale),
    badge: localized(service, "category", locale),
    imageUrl: service.imageUrl || "/images/chantiers/caniveau-coule-en-place-01.jpeg",
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const [service, allServices, seo] = await Promise.all([
    getServiceBySlug(slug),
    getPublishedServices(),
    getSeoSettings(),
  ]);

  if (!service) notFound();
  const baseUrl = getCanonicalBaseUrl(seo);

  const t = await getTranslations("servicesPage");
  const tNav = await getTranslations("nav");

  const title = localized(service, "title", locale);
  const content = localized(service, "content", locale);
  const paragraphs = content.split("\n\n").filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          buildServiceSchema(baseUrl, service, locale, seo),
          buildBreadcrumbSchema(baseUrl, [
            { name: tNav("home"), path: `/${locale}` },
            { name: tNav("services"), path: `/${locale}/metiers` },
            { name: title, path: `/${locale}/metiers/${slug}` },
          ]),
        ]}
      />
      <PageBanner
        badge={localized(service, "category", locale)}
        title={title}
        subtitle={localized(service, "excerpt", locale)}
        breadcrumbCurrent={title}
        homeLabel={tNav("home")}
        imageUrl={
          service.imageUrl || "/images/chantiers/caniveau-coule-en-place-01.jpeg"
        }
      />

      <section className="py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6">
              <div className="overflow-hidden rounded-none border border-sgi-border sgi-card-shadow aspect-[16/9]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    service.imageUrl ||
                    "/images/chantiers/pose-bordures-voirie-01.jpeg"
                  }
                  alt={title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="rounded-none border border-sgi-border bg-white p-6 sm:p-10 sgi-card-shadow space-y-4">
                {paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-sgi-navy/90 leading-relaxed whitespace-pre-line"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <Link
                href="/metiers"
                className="inline-flex items-center gap-2 text-sm font-bold text-sgi-blue hover:text-sgi-red transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t("backToServices")}</span>
              </Link>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-none bg-sgi-navy text-white p-7 space-y-4">
                <h2 className="font-display text-xl font-black">
                  {t("ctaTitle")}
                </h2>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-none sgi-gradient-red px-6 py-3 text-xs font-extrabold text-white sgi-glow-red"
                >
                  <span>{t("ctaButton")}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="rounded-none border border-sgi-border bg-white p-6 space-y-3">
                <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-sgi-navy">
                  {tNav("services")}
                </h3>
                <div className="flex flex-col gap-1.5">
                  {allServices.map((item) => (
                    <Link
                      key={item.id}
                      href={`/metiers/${item.slug}`}
                      className={`px-3.5 py-2.5 rounded-none text-xs font-bold transition-colors ${
                        item.slug === slug
                          ? "bg-sgi-blue text-white"
                          : "hover:bg-sgi-surface text-sgi-navy"
                      }`}
                    >
                      {localized(item, "title", locale)}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
