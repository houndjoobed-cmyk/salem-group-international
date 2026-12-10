"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, Gauge, Award, ShieldCheck, HardHat } from "lucide-react";
import { cn } from "@/lib/utils";
import { TypewriterText } from "@/components/motion/typewriter-text";
import { TiltCard } from "@/components/motion/tilt-card";

gsap.registerPlugin(useGSAP);

interface HighlightItem {
  titleFr: string;
  titleEn: string;
  textFr: string;
  textEn: string;
}

interface HeroSectionProps {
  locale: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  slides?: string[];
  highlights: HighlightItem[];
}

const ICONS = [Gauge, Award, ShieldCheck, HardHat];

const DEFAULT_SLIDES = [
  "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
  "/images/chantiers/betonnage-terre-plein-toupie.jpeg",
  "/images/chantiers/bassin-retention-eau-panoramique.jpeg",
  "/images/chantiers/prefabrication-sous-hangar.jpeg",
];

export function HeroSection({
  locale,
  badge,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  imageUrl,
  slides,
  highlights,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const slideList = (() => {
    const base = slides && slides.length > 0 ? slides : DEFAULT_SLIDES;
    const merged = [imageUrl, ...base].filter(Boolean);
    return Array.from(new Set(merged));
  })();

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slideList.length <= 1 || paused) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideList.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [slideList.length, paused]);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
      }).from(
        ".hero-card",
        {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
        },
        "-=0.3"
      );
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="w-full">
      {/* Full-width Hero Banner matching screenshot: deep navy left, sharp photos right, auto-carousel */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full overflow-hidden rounded-none bg-[#071A3D] min-h-[520px] lg:min-h-[600px] flex items-center"
      >
        {/* Auto-fading slide images */}
        <div className="absolute inset-0">
          {slideList.map((src, idx) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={src}
              src={src}
              alt={`${title} - ${idx + 1}`}
              className={cn(
                "absolute inset-y-0 right-0 h-full w-full lg:w-[72%] object-cover object-center transition-opacity duration-700 ease-in-out",
                idx === activeIndex ? "opacity-100 animate-sgi-ken-burns" : "opacity-0"
              )}
            />
          ))}
        </div>

        {/* Smooth horizontal fade from deep SGI navy on the left to crisp photo on the right (no grid) */}
        <div
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, #071A3D 0%, #071A3D 33%, rgba(7,26,61,0.92) 45%, rgba(7,26,61,0.45) 62%, rgba(7,26,61,0.08) 80%, transparent 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,26,61,0.86) 0%, rgba(7,26,61,0.68) 55%, rgba(7,26,61,0.88) 100%)",
          }}
        />

        {/* Left-aligned Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-xl text-white">
            <div className="hero-stagger inline-flex items-center gap-2 border border-white/25 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] mb-5">
              <span className="h-2 w-2 rounded-full bg-sgi-red-bright" />
              <span>{badge}</span>
            </div>

            <h1 className="hero-stagger font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.1] tracking-tight text-white">
              <TypewriterText text={title} speedMs={28} />
            </h1>

            <p className="hero-stagger mt-4 max-w-lg text-sm sm:text-base text-white/85 leading-relaxed">
              {subtitle}
            </p>

            {/* Two square buttons side by side matching reference screenshot */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={ctaHref || "/contact"}
                className="inline-flex items-center justify-center rounded-none bg-sgi-red hover:bg-red-700 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                {ctaLabel}
              </Link>
              <Link
                href="/metiers/extrusion-beton"
                className="inline-flex items-center justify-center rounded-none border border-white/60 bg-transparent hover:bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                {locale === "en" ? "Concrete Extrusion" : "Extrusion béton"}
              </Link>
            </div>
          </div>
        </div>

        {/* Centered Bottom Pagination Pill matching screenshot */}
        {slideList.length > 1 && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 rounded-full bg-black/45 px-4 py-2 backdrop-blur-sm">
            {slideList.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={cn(
                  "h-2.5 w-2.5 rounded-full transition-all cursor-pointer",
                  idx === activeIndex
                    ? "bg-white scale-110"
                    : "border border-white/80 bg-transparent hover:bg-white/40"
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* 4 Highlight Cards cleanly below Hero with square borders */}
      <div className="bg-sgi-surface/70 border-b border-sgi-border py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.slice(0, 4).map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              const cardTitle = locale === "en" ? item.titleEn : item.titleFr;
              const cardText = locale === "en" ? item.textEn : item.textFr;
              return (
                <TiltCard
                  key={idx}
                  className="hero-card border border-sgi-border bg-white p-6 sgi-card-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-none bg-sgi-blue/8 text-sgi-blue group-hover:bg-sgi-red/10 group-hover:text-sgi-red transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="font-display text-base font-extrabold text-sgi-navy">
                      {cardTitle}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {cardText}
                    </p>
                  </div>
                  <div className="mt-5 flex justify-end">
                    <Link
                      href="/metiers"
                      aria-label={cardTitle}
                      className="flex h-8 w-8 items-center justify-center rounded-none border border-sgi-border text-sgi-navy group-hover:border-sgi-red group-hover:bg-sgi-red group-hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
