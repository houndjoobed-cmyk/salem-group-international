import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPostBySlug, getSeoSettings } from "@/lib/data/public";
import { localized } from "@/lib/i18n-helpers";
import { buildPageMetadata, getCanonicalBaseUrl } from "@/lib/seo/metadata";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/shared/page-banner";
import { ArrowLeft, CalendarDays } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Actualité | SGI" };
  return buildPageMetadata({
    locale,
    path: `/actualites/${slug}`,
    title: localized(post, "title", locale),
    description: localized(post, "excerpt", locale),
    badge: locale === "en" ? "NEWS" : "ACTUALITÉ",
    imageUrl: post.coverUrl || "/images/chantiers/pose-bordures-voirie-01.jpeg",
    type: "article",
    publishedTime: post.publishedAt,
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const [post, seo] = await Promise.all([getPostBySlug(slug), getSeoSettings()]);
  if (!post) notFound();
  const baseUrl = getCanonicalBaseUrl(seo);

  const t = await getTranslations("newsPage");
  const tNav = await getTranslations("nav");

  const title = localized(post, "title", locale);
  const content = localized(post, "content", locale);

  return (
    <>
      <JsonLd
        data={[
          buildArticleSchema(baseUrl, post, locale),
          buildBreadcrumbSchema(baseUrl, [
            { name: tNav("home"), path: `/${locale}` },
            { name: tNav("news"), path: `/${locale}/actualites` },
            { name: title, path: `/${locale}/actualites/${slug}` },
          ]),
        ]}
      />
      <PageBanner
        badge={t("badge")}
        title={title}
        subtitle={localized(post, "excerpt", locale)}
        breadcrumbCurrent={tNav("news")}
        homeLabel={tNav("home")}
        imageUrl={
          post.coverUrl || "/images/chantiers/pose-bordures-voirie-01.jpeg"
        }
      />

      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold text-sgi-red uppercase tracking-wider">
            <CalendarDays className="h-4 w-4" />
            <span>
              {t("publishedOn")}{" "}
              {post.publishedAt.toLocaleDateString(
                locale === "en" ? "en-US" : "fr-FR",
                { year: "numeric", month: "long", day: "numeric" }
              )}
            </span>
          </div>

          <div className="overflow-hidden rounded-none border border-sgi-border sgi-card-shadow aspect-[16/9]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                post.coverUrl ||
                "/images/chantiers/pose-bordures-voirie-01.jpeg"
              }
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>

          <article className="rounded-none border border-sgi-border bg-white p-6 sm:p-10 sgi-card-shadow space-y-4">
            {content.split("\n\n").map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base text-sgi-navy/90 leading-relaxed whitespace-pre-line"
              >
                {paragraph}
              </p>
            ))}
          </article>

          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-sm font-bold text-sgi-blue hover:text-sgi-red"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t("backToNews")}</span>
          </Link>
        </div>
      </section>
    </>
  );
}
