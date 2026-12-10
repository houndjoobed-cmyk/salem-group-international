import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getProjectBySlug, getSeoSettings } from "@/lib/data/public";
import { formatFcfa, localized } from "@/lib/i18n-helpers";
import { buildPageMetadata, getCanonicalBaseUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildProjectSchema,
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
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Projet | SGI" };
  return buildPageMetadata({
    locale,
    path: `/references/${slug}`,
    title: localized(project, "title", locale),
    description: localized(project, "description", locale),
    badge: project.client,
    subtitle: `${project.period} • ${project.location}`,
    imageUrl:
      project.coverUrl || "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const [project, seo] = await Promise.all([
    getProjectBySlug(slug),
    getSeoSettings(),
  ]);
  if (!project) notFound();
  const baseUrl = getCanonicalBaseUrl(seo);

  const t = await getTranslations("projectsPage");
  const tNav = await getTranslations("nav");
  const tCommon = await getTranslations("common");

  const title = localized(project, "title", locale);

  return (
    <>
      <JsonLd
        data={[
          buildProjectSchema(baseUrl, project, locale),
          buildBreadcrumbSchema(baseUrl, [
            { name: tNav("home"), path: `/${locale}` },
            { name: tNav("projects"), path: `/${locale}/references` },
            { name: title, path: `/${locale}/references/${slug}` },
          ]),
        ]}
      />
      <PageBanner
        badge={project.client}
        title={title}
        subtitle={`${project.period} • ${project.location}`}
        breadcrumbCurrent={project.client}
        homeLabel={tNav("home")}
        imageUrl={
          project.coverUrl ||
          "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg"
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
                    project.coverUrl ||
                    "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg"
                  }
                  alt={title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="rounded-none border border-sgi-border bg-white p-6 sm:p-8 sgi-card-shadow">
                <p className="text-base text-sgi-navy/90 leading-relaxed whitespace-pre-line">
                  {localized(project, "description", locale)}
                </p>
              </div>

              {project.images.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.images.map((img) => (
                    <div
                      key={img.id}
                      className="overflow-hidden rounded-none border border-sgi-border bg-white sgi-card-shadow"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.imageUrl}
                        alt={localized(img, "caption", locale) || title}
                        className="h-56 w-full object-cover"
                      />
                      {(img.captionFr || img.captionEn) && (
                        <div className="p-3 text-xs font-semibold text-sgi-navy">
                          {localized(img, "caption", locale)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <Link
                href="/references"
                className="inline-flex items-center gap-2 text-sm font-bold text-sgi-blue hover:text-sgi-red"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{t("backToProjects")}</span>
              </Link>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-none border border-sgi-border bg-white p-6 sgi-card-shadow space-y-4">
                <div>
                  <div className="text-[11px] font-bold uppercase text-muted-foreground">
                    {t("clientLabel")}
                  </div>
                  <div className="font-display text-lg font-black text-sgi-navy">
                    {project.client}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-muted-foreground">
                    {t("periodLabel")}
                  </div>
                  <div className="font-bold text-sgi-red">{project.period}</div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-muted-foreground">
                    {t("amountLabel")}
                  </div>
                  <div className="font-display text-xl font-black text-sgi-blue">
                    {formatFcfa(project.amountFcfa, locale)} {tCommon("fcfa")}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-muted-foreground">
                    {t("funderLabel")}
                  </div>
                  <div className="font-semibold text-sgi-navy">
                    {project.funder}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-muted-foreground">
                    {t("locationLabel")}
                  </div>
                  <div className="font-semibold text-sgi-navy">
                    {project.location}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-none sgi-gradient-red px-5 py-3 text-xs font-extrabold text-white sgi-glow-red"
                >
                  <span>{tNav("quote")}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
