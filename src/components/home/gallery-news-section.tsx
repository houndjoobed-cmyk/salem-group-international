"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { formatFcfa } from "@/lib/i18n-helpers";
import { CharReveal } from "@/components/motion/char-reveal";
import { TiltCard } from "@/components/motion/tilt-card";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ShowcaseProject {
  id: number;
  slug: string;
  title: string;
  client: string;
  period: string;
  amountFcfa: number;
  funder: string;
  description: string;
  coverUrl: string;
}

interface NewsPost {
  id: number;
  slug: string;
  title: string;
  coverUrl: string;
  publishedAt: string;
}

export function GalleryAndNewsSection({
  locale,
  projects,
  posts,
}: {
  locale: string;
  projects: ShowcaseProject[];
  posts: NewsPost[];
}) {
  const t = useTranslations("home");
  const tCommon = useTranslations("common");
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".showcase-card", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        scrollTrigger: {
          trigger: ".showcase-list",
          start: "top 80%",
          once: true,
        },
      });
      const parallaxImgs = containerRef.current?.querySelectorAll(".showcase-bg-img");
      parallaxImgs?.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {/* Stacked Project Showcase matching Behance Gallery Section */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-2 sm:px-6">
          <div className="rounded-none bg-sgi-surface border border-sgi-border px-4 py-14 sm:px-10 lg:px-14 lg:py-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sgi-blue">
                {t("galleryEyebrow")}
              </span>
              <CharReveal
                as="h2"
                text={t("galleryTitle")}
                highlightText={t("galleryTitleHighlight")}
                highlightClassName="text-sgi-red"
                className="mt-2 font-display text-3xl sm:text-4xl font-black text-sgi-navy"
              />
            </div>

            <div className="showcase-list space-y-6">
              {projects.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  className="showcase-card group relative overflow-hidden rounded-none min-h-[300px] sm:min-h-[360px] flex items-end sm:items-center justify-end p-4 sm:p-8 lg:p-10 sgi-card-shadow"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      proj.coverUrl ||
                      "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg"
                    }
                    alt={proj.title}
                    className="showcase-bg-img absolute inset-0 h-[116%] -top-[8%] w-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-sgi-navy/50 via-sgi-navy/25 to-sgi-navy/70" />

                  {/* Floating White Info Card on Right matching template */}
                  <div className="relative z-10 w-full sm:w-[430px] rounded-none bg-white p-6 sm:p-7 shadow-2xl">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-sgi-blue">
                      <span>{proj.client}</span>
                      <span className="text-sgi-red">{proj.period}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg sm:text-xl font-black text-sgi-navy leading-snug">
                      {proj.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {proj.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-sgi-border">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                          {proj.funder}
                        </div>
                        <div className="font-display text-sm font-black text-sgi-navy">
                          {formatFcfa(proj.amountFcfa, locale)}{" "}
                          {tCommon("fcfa")}
                        </div>
                      </div>
                      <Link
                        href={`/references/${proj.slug}`}
                        aria-label={t("galleryViewProject")}
                        className="flex h-10 w-10 items-center justify-center rounded-none sgi-gradient-red text-white shadow-md hover:scale-110 transition-transform shrink-0"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/references"
                className="inline-flex items-center gap-2 rounded-none sgi-gradient-blue px-7 py-3 text-xs font-extrabold text-white sgi-glow-blue hover:opacity-95 transition-opacity"
              >
                <span>{t("galleryAllProjects")}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* News & Articles Grid */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sgi-blue">
                {t("newsEyebrow")}
              </span>
              <CharReveal
                as="h2"
                text={t("newsTitle")}
                highlightText={t("newsTitleHighlight")}
                highlightClassName="text-sgi-red"
                className="mt-2 font-display text-3xl sm:text-4xl font-black text-sgi-navy"
              />
            </div>

            <Link
              href="/actualites"
              className="inline-flex items-center gap-2 rounded-none border border-sgi-border bg-white pl-5 pr-2 py-2 text-xs font-extrabold text-sgi-navy hover:border-sgi-blue transition-colors self-start sm:self-auto"
            >
              <span>{t("newsAll")}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-none sgi-gradient-red text-white">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {posts.slice(0, 4).map((post) => (
              <TiltCard
                key={post.id}
                className="border border-sgi-border bg-white sgi-card-shadow overflow-hidden"
              >
                <Link
                  href={`/actualites/${post.slug}`}
                  className="grid grid-cols-1 sm:grid-cols-12 h-full"
                >
                  <div className="sm:col-span-5 h-48 sm:h-full overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        post.coverUrl ||
                        "/images/chantiers/pose-bordures-voirie-01.jpeg"
                      }
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-sgi-red uppercase tracking-wider">
                        <CalendarDays className="h-3.5 w-3.5" />
                        <span>
                          {new Date(post.publishedAt).toLocaleDateString(
                            locale === "en" ? "en-US" : "fr-FR",
                            { year: "numeric", month: "short", day: "numeric" }
                          )}
                        </span>
                        <span className="text-muted-foreground">• SGI</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-base sm:text-lg font-extrabold text-sgi-navy leading-snug group-hover:text-sgi-blue transition-colors line-clamp-3">
                        {post.title}
                      </h3>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs font-bold text-sgi-blue">
                        {t("newsReadMore")}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-none border border-sgi-border text-sgi-navy group-hover:bg-sgi-red group-hover:text-white group-hover:border-sgi-red transition-colors">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
