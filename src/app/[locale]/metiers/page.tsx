import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  getPageSectionsMap,
  getPublishedServices,
  getSeoSettings,
} from "@/lib/data/public";
import { localized } from "@/lib/i18n-helpers";
import { buildPageMetadata, getCanonicalBaseUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildTypedWebPageSchema,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/shared/page-banner";
import { ArrowUpRight, CheckCircle2, Zap } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { TiltCard } from "@/components/motion/tilt-card";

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
    path: "/metiers",
    title: isEn
      ? "Services, Roads & Slipform Concrete Extrusion"
      : "Nos Métiers — Voirie, Assainissement & Extrusion Béton",
    description: isEn
      ? "Urban roads and paving, stormwater drainage collectors, precast concrete units, and continuous slipform concrete extrusion across Benin, WAEMU, and international tenders."
      : "Voirie et pavage, assainissement pluvial, préfabrication béton industrielle et extrusion continue de bordures et caniveaux au Bénin, en zone UEMOA et à l'international.",
    badge: isEn ? "OUR SERVICES" : "NOS MÉTIERS",
    imageUrl: "/images/chantiers/pose-bordures-voirie-01.jpeg",
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("servicesPage");
  const tNav = await getTranslations("nav");

  const [servicesList, sectionsMap, seo] = await Promise.all([
    getPublishedServices(),
    getPageSectionsMap(),
    getSeoSettings(),
  ]);
  const baseUrl = getCanonicalBaseUrl(seo);

  const extrusionBanner = sectionsMap.extrusion_banner;
  const extrusionData = (extrusionBanner?.data ?? {}) as {
    profilesFr?: string[];
    profilesEn?: string[];
  };
  const profiles =
    locale === "en" && extrusionData.profilesEn?.length
      ? extrusionData.profilesEn
      : extrusionData.profilesFr ?? [];

  return (
    <>
      <JsonLd
        data={[
          buildTypedWebPageSchema({
            type: "CollectionPage",
            name: t("title"),
            description: t("subtitle"),
            url: `${baseUrl}/${locale}/metiers`,
            locale,
            baseUrl,
          }),
          buildBreadcrumbSchema(baseUrl, [
            { name: tNav("home"), path: `/${locale}` },
            { name: tNav("services"), path: `/${locale}/metiers` },
          ]),
        ]}
      />
      <PageBanner
        badge={t("badge")}
        title={t("title")}
        subtitle={t("subtitle")}
        breadcrumbCurrent={tNav("services")}
        homeLabel={tNav("home")}
        imageUrl="/images/chantiers/pose-bordures-voirie-01.jpeg"
      />

      {/* Services Grid */}
      <section className="py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {servicesList.map((svc) => (
                <TiltCard
                  key={svc.id}
                  className="reveal-item border border-sgi-border bg-white sgi-card-shadow overflow-hidden"
                >
                  <Link
                    href={`/metiers/${svc.slug}`}
                    className="flex flex-col h-full"
                  >
                    <div className="relative h-56 overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          svc.imageUrl ||
                          "/images/chantiers/caniveau-coule-en-place-01.jpeg"
                        }
                        alt={localized(svc, "title", locale)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-none sgi-gradient-red text-white shadow-lg">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex-1 p-6">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-sgi-blue">
                        {localized(svc, "category", locale)}
                      </span>
                      <h2 className="mt-1.5 font-display text-xl font-black text-sgi-navy group-hover:text-sgi-blue transition-colors">
                        {localized(svc, "title", locale)}
                      </h2>
                      <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                        {localized(svc, "excerpt", locale)}
                      </p>
                    </div>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Highlighted Extrusion Section */}
      <section className="py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-none bg-sgi-navy text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-none bg-sgi-red px-4 py-1 text-xs font-extrabold uppercase tracking-wider">
                <Zap className="h-3.5 w-3.5" />
                {t("extrusionBadge")}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-black">
                {t("extrusionTitle")}
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {extrusionBanner
                  ? localized(extrusionBanner, "body", locale)
                  : t("extrusionIntro")}
              </p>
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-sgi-blue-bright mb-3">
                  {t("profilesTitle")}
                </h3>
                <ul className="space-y-2">
                  {profiles.map((p, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-white/90"
                    >
                      <CheckCircle2 className="h-4 w-4 text-sgi-red-bright shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2">
                <Link
                  href="/metiers/extrusion-beton"
                  className="inline-flex items-center gap-2 rounded-none bg-white px-6 py-3 text-xs font-extrabold text-sgi-navy hover:bg-sgi-surface transition-colors"
                >
                  <span>
                    {extrusionBanner
                      ? localized(extrusionBanner, "ctaLabel", locale)
                      : t("ctaButton")}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-sgi-red" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 overflow-hidden rounded-none aspect-[4/3] border border-white/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  extrusionBanner?.imageUrl ||
                  "/images/chantiers/pose-bordures-voirie-01.jpeg"
                }
                alt={t("extrusionTitle")}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
