"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Link } from "@/i18n/navigation";
import {
  ArrowUpRight,
  Gauge,
  Award,
  ShieldCheck,
  HardHat,
} from "lucide-react";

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
  highlights: HighlightItem[];
}

const ICONS = [Gauge, Award, ShieldCheck, HardHat];

export function HeroSection({
  locale,
  badge,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  imageUrl,
  highlights,
}: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
      }).from(
        ".hero-card",
        {
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
        },
        "-=0.35"
      );
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="pt-4 pb-10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Main Hero Rounded Frame */}
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] min-h-[520px] sm:min-h-[580px] flex items-center justify-center shadow-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl || "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg"}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover scale-[1.02]"
          />
          {/* Deep SGI Navy + Blue radial/linear overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,26,61,0.72) 0%, rgba(3,70,156,0.52) 55%, rgba(7,26,61,0.84) 100%)",
            }}
          />

          {/* Decorative Blueprint Grid lines */}
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />

          {/* Centered Content */}
          <div className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center text-white">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] backdrop-blur-md mb-6">
              <span className="h-2 w-2 rounded-full bg-sgi-red-bright" />
              <span>{badge}</span>
            </div>

            <h1 className="hero-stagger font-display text-3xl sm:text-5xl lg:text-[56px] font-black leading-[1.08] tracking-tight text-white">
              {title}
            </h1>

            <p className="hero-stagger mt-5 mx-auto max-w-2xl text-sm sm:text-base text-white/85 leading-relaxed">
              {subtitle}
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={ctaHref || "/contact"}
                className="inline-flex items-center gap-3 rounded-full bg-white pl-6 pr-2 py-2 text-sm font-extrabold text-sgi-navy shadow-xl hover:scale-[1.03] transition-transform"
              >
                <span>{ctaLabel}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full sgi-gradient-red text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="/metiers/extrusion-beton"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <span>
                  {locale === "en" ? "Concrete Extrusion" : "Extrusion béton"}
                </span>
              </Link>
            </div>
          </div>

          {/* Right Vertical Dots matching template */}
          <div className="hidden md:flex flex-col gap-2.5 absolute right-6 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/15 p-2 backdrop-blur-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
            <span className="h-2 w-2 rounded-full bg-white/45" />
            <span className="h-2 w-2 rounded-full bg-white/45" />
          </div>
        </div>

        {/* 4 Overlapping Highlight Cards */}
        <div className="relative z-20 mx-auto -mt-12 max-w-[1220px] px-2 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.slice(0, 4).map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              const cardTitle = locale === "en" ? item.titleEn : item.titleFr;
              const cardText = locale === "en" ? item.textEn : item.textFr;
              return (
                <div
                  key={idx}
                  className="hero-card group relative flex flex-col justify-between rounded-2xl border border-sgi-border bg-white p-6 sgi-card-shadow transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sgi-blue/8 text-sgi-blue group-hover:bg-sgi-red/10 group-hover:text-sgi-red transition-colors">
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
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-sgi-border text-sgi-navy group-hover:border-sgi-red group-hover:bg-sgi-red group-hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
