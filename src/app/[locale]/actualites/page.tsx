import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPublishedPosts, getSeoSettings } from "@/lib/data/public";
import { localized } from "@/lib/i18n-helpers";
import { buildPageMetadata, getCanonicalBaseUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildTypedWebPageSchema,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/shared/page-banner";
import { ArrowUpRight, CalendarDays } from "lucide-react";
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
    path: "/actualites",
    title: isEn
      ? "News, Field Updates & Engineering Insights"
      : "Actualités & Suivi des Chantiers BTP",
    description: isEn
      ? "Field updates, new slipform equipment acquisitions, contract milestones, and corporate announcements from SALEM GROUP INTERNATIONAL."
      : "Actualités terrain, déploiement de nos extrudeuses, livraisons d'ouvrages et communiqués de SALEM GROUP INTERNATIONAL.",
    badge: isEn ? "NEWS" : "ACTUALITÉS",
    imageUrl: "/images/chantiers/prefabrication-sous-hangar.jpeg",
  });
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("newsPage");
  const tHome = await getTranslations("home");
  const tNav = await getTranslations("nav");

  const [postRows, seo] = await Promise.all([
    getPublishedPosts(),
    getSeoSettings(),
  ]);
  const baseUrl = getCanonicalBaseUrl(seo);

  return (
    <>
      <JsonLd
        data={[
          buildTypedWebPageSchema({
            type: "Blog",
            name: t("title"),
            description: t("subtitle"),
            url: `${baseUrl}/${locale}/actualites`,
            locale,
            baseUrl,
          }),
          buildBreadcrumbSchema(baseUrl, [
            { name: tNav("home"), path: `/${locale}` },
            { name: tNav("news"), path: `/${locale}/actualites` },
          ]),
        ]}
      />
      <PageBanner
        badge={t("badge")}
        title={t("title")}
        subtitle={t("subtitle")}
        breadcrumbCurrent={tNav("news")}
        homeLabel={tNav("home")}
        imageUrl="/images/chantiers/prefabrication-sous-hangar.jpeg"
      />

      <section className="py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {postRows.map((post) => (
                <TiltCard
                  key={post.id}
                  className="reveal-item border border-sgi-border bg-white sgi-card-shadow overflow-hidden"
                >
                  <Link
                    href={`/actualites/${post.slug}`}
                    className="flex flex-col h-full"
                  >
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          post.coverUrl ||
                          "/images/chantiers/pose-bordures-voirie-01.jpeg"
                        }
                        alt={localized(post, "title", locale)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-bold text-sgi-red">
                          <CalendarDays className="h-3.5 w-3.5" />
                          <span>
                            {post.publishedAt.toLocaleDateString(
                              locale === "en" ? "en-US" : "fr-FR",
                              { year: "numeric", month: "long", day: "numeric" }
                            )}
                          </span>
                        </div>
                        <h2 className="mt-2 font-display text-lg font-black text-sgi-navy leading-snug group-hover:text-sgi-blue transition-colors">
                          {localized(post, "title", locale)}
                        </h2>
                        <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                          {localized(post, "excerpt", locale)}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-sgi-border flex items-center justify-between text-xs font-bold text-sgi-blue">
                        <span>{tHome("newsReadMore")}</span>
                        <ArrowUpRight className="h-4 w-4 text-sgi-red" />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
