"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CharReveal } from "@/components/motion/char-reveal";
import { TiltCard } from "@/components/motion/tilt-card";

interface ServiceCardItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  imageUrl: string;
}

export function ServicesCarousel({
  services,
}: {
  services: ServiceCardItem[];
}) {
  const t = useTranslations("home");
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: "prev" | "next") {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }

  return (
    <section className="py-6">
      <div className="mx-auto max-w-[1380px] px-2 sm:px-6">
        <div className="rounded-none bg-sgi-navy px-5 py-14 sm:px-10 lg:px-14 lg:py-20 text-white shadow-2xl">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sgi-blue-bright">
                {t("servicesEyebrow")}
              </span>
              <CharReveal
                as="h2"
                text={t("servicesTitle")}
                highlightText={t("servicesTitleHighlight")}
                highlightClassName="text-sgi-red-bright"
                className="mt-2 font-display text-3xl sm:text-4xl lg:text-[44px] font-black leading-tight"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:max-w-md">
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                {t("servicesSubtitle")}{" "}
                <Link
                  href="/metiers"
                  className="underline font-bold text-white hover:text-sgi-blue-bright ml-1"
                >
                  {t("servicesCtaLink")}
                </Link>
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollByCard("prev")}
                  aria-label="Précédent"
                  className="flex h-10 w-10 items-center justify-center rounded-none border border-white/20 bg-white/10 text-white hover:bg-white hover:text-sgi-navy transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard("next")}
                  aria-label="Suivant"
                  className="flex h-10 w-10 items-center justify-center rounded-none sgi-gradient-red text-white hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Scroll Track */}
          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {services.map((svc) => (
              <div
                key={svc.id}
                className="snap-start shrink-0 w-[85%] sm:w-[48%] lg:w-[32%]"
              >
                <TiltCard className="bg-white text-sgi-navy overflow-hidden flex flex-col">
                  <Link href={`/metiers/${svc.slug}`} className="flex flex-col h-full">
                    <div className="relative h-52 overflow-hidden bg-slate-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={svc.imageUrl || "/images/chantiers/caniveau-coule-en-place-01.jpeg"}
                        alt={svc.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-none sgi-gradient-red text-white shadow-lg transition-transform group-hover:scale-110">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex-1 p-6">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-sgi-blue">
                        {svc.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-lg font-extrabold text-sgi-navy group-hover:text-sgi-blue transition-colors">
                        {svc.title}
                      </h3>
                      <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                        {svc.excerpt}
                      </p>
                    </div>
                  </Link>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
