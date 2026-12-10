import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPublishedProjects, getSeoSettings } from "@/lib/data/public";
import { formatFcfa, localized } from "@/lib/i18n-helpers";
import { buildPageMetadata, getCanonicalBaseUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildTypedWebPageSchema,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/shared/page-banner";
import { ArrowUpRight, MapPin, Building2 } from "lucide-react";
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
    path: "/references",
    title: isEn
      ? "Track Record, Public Works Contracts & Major Clients"
      : "Références & Marchés BTP Exécutés",
    description: isEn
      ? "Executed contracts with RCC Nigeria, PORTEO-BTP, EBOMAF, OFMAS, SBI, SIPI-Benin and ADEOTI SA under World Bank, BOAD, IsDB and EU funding."
      : "Marchés exécutés pour RCC Nigeria, PORTEO-BTP, EBOMAF, OFMAS, SBI, SIPI-Bénin et ADÉOTI SA sur financements Banque Mondiale, BOAD, BID et UE.",
    badge: isEn ? "TRACK RECORD" : "RÉFÉRENCES",
    imageUrl: "/images/chantiers/bassin-retention-eau-panoramique.jpeg",
  });
}

const CLIENT_CUMULATIVE = [
  { name: "RCC Nigeria Ltd", amountM: 355 },
  { name: "PORTEO-BTP", amountM: 320 },
  { name: "NSE & CGTS", amountM: 250 },
  { name: "EBOMAF", amountM: 225 },
  { name: "OFMAS", amountM: 200 },
  { name: "SBI International", amountM: 181 },
  { name: "SIPI-Bénin", amountM: 120 },
  { name: "ADÉOTI SA", amountM: 111 },
];

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("projectsPage");
  const tNav = await getTranslations("nav");
  const tCommon = await getTranslations("common");

  const [projectList, seo] = await Promise.all([
    getPublishedProjects(),
    getSeoSettings(),
  ]);
  const baseUrl = getCanonicalBaseUrl(seo);

  return (
    <>
      <JsonLd
        data={[
          buildTypedWebPageSchema({
            type: "CollectionPage",
            name: t("title"),
            description: t("subtitle"),
            url: `${baseUrl}/${locale}/references`,
            locale,
            baseUrl,
          }),
          buildBreadcrumbSchema(baseUrl, [
            { name: tNav("home"), path: `/${locale}` },
            { name: tNav("projects"), path: `/${locale}/references` },
          ]),
        ]}
      />
      <PageBanner
        badge={t("badge")}
        title={t("title")}
        subtitle={t("subtitle")}
        breadcrumbCurrent={tNav("projects")}
        homeLabel={tNav("home")}
        imageUrl="/images/chantiers/bassin-retention-eau-panoramique.jpeg"
      />

      {/* Project Cards */}
      <section className="py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectList.map((proj) => (
                <TiltCard
                  key={proj.id}
                  className="reveal-item border border-sgi-border bg-white sgi-card-shadow overflow-hidden"
                >
                  <Link
                    href={`/references/${proj.slug}`}
                    className="flex flex-col h-full"
                  >
                    <div className="relative h-56 overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          proj.coverUrl ||
                          "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg"
                        }
                        alt={localized(proj, "title", locale)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-none bg-sgi-navy/85 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                        {proj.period}
                      </span>
                      <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-none sgi-gradient-red text-white shadow-lg">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-extrabold text-sgi-blue uppercase tracking-wider">
                          <Building2 className="h-3.5 w-3.5" />
                          <span>{proj.client}</span>
                        </div>
                        <h2 className="mt-2 font-display text-lg font-black text-sgi-navy leading-snug group-hover:text-sgi-blue transition-colors">
                          {localized(proj, "title", locale)}
                        </h2>
                        <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                          {localized(proj, "description", locale)}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-sgi-border flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5 text-sgi-red" />
                          {proj.location}
                        </span>
                        <span className="font-display text-xs font-black text-sgi-navy">
                          {formatFcfa(proj.amountFcfa, locale)} {tCommon("fcfa")}
                        </span>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Table of 6 Flagship Contracts */}
      <section className="py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-none border border-sgi-border bg-white p-6 sm:p-8 sgi-card-shadow overflow-x-auto">
            <h2 className="font-display text-2xl font-black text-sgi-navy mb-6">
              {t("tableTitle")}
            </h2>
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-sgi-border text-xs font-extrabold uppercase tracking-wider text-sgi-blue">
                  <th className="pb-3 pr-4">{t("colPeriod")}</th>
                  <th className="pb-3 pr-4">{t("colProject")}</th>
                  <th className="pb-3 pr-4">{t("colClient")}</th>
                  <th className="pb-3 pr-4">{t("colLocation")}</th>
                  <th className="pb-3 text-right">{t("colAmount")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sgi-border">
                {projectList.map((proj) => (
                  <tr
                    key={proj.id}
                    className="hover:bg-sgi-surface/70 transition-colors"
                  >
                    <td className="py-4 pr-4 font-semibold text-sgi-red whitespace-nowrap">
                      {proj.period}
                    </td>
                    <td className="py-4 pr-4 font-bold text-sgi-navy">
                      <Link
                        href={`/references/${proj.slug}`}
                        className="hover:text-sgi-blue underline-offset-4 hover:underline"
                      >
                        {localized(proj, "title", locale)}
                      </Link>
                    </td>
                    <td className="py-4 pr-4 font-semibold text-sgi-navy whitespace-nowrap">
                      {proj.client}
                    </td>
                    <td className="py-4 pr-4 text-muted-foreground">
                      {proj.location}
                    </td>
                    <td className="py-4 text-right font-display font-black text-sgi-navy whitespace-nowrap">
                      {formatFcfa(proj.amountFcfa, locale)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cumulative Bar Breakdown */}
          <div className="rounded-none bg-sgi-navy text-white p-6 sm:p-10">
            <h2 className="font-display text-2xl font-black mb-6">
              {t("cumulTitle")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CLIENT_CUMULATIVE.map((c) => {
                const widthPct = Math.round((c.amountM / 355) * 100);
                return (
                  <div key={c.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{c.name}</span>
                      <span className="text-sgi-blue-bright">
                        {c.amountM} M {tCommon("fcfa")}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full sgi-gradient-red"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
