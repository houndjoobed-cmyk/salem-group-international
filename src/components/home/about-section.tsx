"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, CheckCircle2, PhoneCall } from "lucide-react";
import { cn } from "@/lib/utils";
import { CharReveal } from "@/components/motion/char-reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AboutSectionProps {
  locale: string;
  title: string;
  highlightYear: string;
  body: string;
  imageUrl: string;
  secondaryImageUrl: string;
  ctaLabel: string;
  ctaHref: string;
  phone: string;
  visionText: string;
  actionText: string;
  excellenceText: string;
  bullets: string[];
}

export function AboutSection({
  title,
  highlightYear,
  body,
  imageUrl,
  secondaryImageUrl,
  ctaLabel,
  ctaHref,
  phone,
  visionText,
  actionText,
  excellenceText,
  bullets,
}: AboutSectionProps) {
  const t = useTranslations("home");
  const [activeTab, setActiveTab] = useState<"vision" | "action" | "excellence">(
    "vision"
  );
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
      gsap.fromTo(
        ".about-parallax-img",
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-parallax-wrap",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const tabContent =
    activeTab === "vision"
      ? visionText
      : activeTab === "action"
      ? actionText
      : excellenceText;

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Asymmetric Photo Collage matching template */}
          <div className="about-reveal lg:col-span-6 relative">
            <div className="about-parallax-wrap relative rounded-none overflow-hidden sgi-card-shadow border border-sgi-border aspect-[4/4.2] bg-sgi-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl || "/images/chantiers/betonnage-terre-plein-toupie.jpeg"}
                alt="SALEM GROUP INTERNATIONAL"
                className="about-parallax-img h-[112%] -mt-[6%] w-full object-cover will-change-transform"
              />
              {/* Square notch accent top-left */}
              <div className="absolute top-0 left-0 h-16 w-28 rounded-none bg-white flex items-center justify-center shadow-sm">
                <span className="font-display text-xl font-black text-sgi-blue">
                  2008
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-none bg-sgi-navy/90 backdrop-blur-md p-4 text-white flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-sgi-blue-bright">
                    Abomey-Calavi • Bénin
                  </div>
                  <div className="font-display text-sm font-extrabold mt-0.5">
                    SALEM GROUP INTERNATIONAL SARL
                  </div>
                </div>
                <span className="rounded-none bg-sgi-red px-3 py-1 text-xs font-extrabold">
                  18 ans
                </span>
              </div>
            </div>
          </div>

          {/* Right: Content + Tabs */}
          <div className="about-reveal lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sgi-blue">
                {t("aboutEyebrow")}
              </span>
              <CharReveal
                as="h2"
                text={title}
                highlightText={`${highlightYear}.`}
                highlightClassName="text-sgi-red"
                className="mt-2 font-display text-3xl sm:text-4xl lg:text-[42px] font-black leading-[1.12] text-sgi-navy"
              />
              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {body}
              </p>
            </div>

            {/* Pill Tabs: Vision / Action / Excellence */}
            <div className="flex flex-wrap gap-2">
              {(["vision", "action", "excellence"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "rounded-none px-5 py-2 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer",
                    activeTab === tab
                      ? "sgi-gradient-red text-white sgi-glow-red"
                      : "border border-sgi-border bg-white text-sgi-navy hover:border-sgi-blue"
                  )}
                >
                  {t(`aboutTabs.${tab}`)}
                </button>
              ))}
            </div>

            {/* Inset Card with Small Photo + Tab Copy + Check Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center rounded-none border border-sgi-border bg-white p-5 sgi-card-shadow">
              <div className="sm:col-span-5 overflow-hidden rounded-none aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    secondaryImageUrl ||
                    "/images/chantiers/equipe-prefabrication-hangar.jpeg"
                  }
                  alt="Équipes SGI"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <p className="text-xs sm:text-sm font-medium text-sgi-navy leading-relaxed">
                  {tabContent}
                </p>
                <ul className="space-y-1.5">
                  {bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 text-sgi-red shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom CTA + Phone Block */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                href={ctaHref || "/a-propos"}
                className="inline-flex items-center gap-3 rounded-none sgi-gradient-blue sgi-glow-blue pl-6 pr-2 py-2 text-xs font-extrabold text-white hover:opacity-95 transition-opacity"
              >
                <span>{ctaLabel}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-none bg-white text-sgi-blue">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>

              <a
                href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 group"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-none bg-sgi-red/10 text-sgi-red group-hover:bg-sgi-red group-hover:text-white transition-colors">
                  <PhoneCall className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[11px] font-semibold text-muted-foreground">
                    {t("aboutPhoneLabel")}
                  </div>
                  <div className="text-sm font-extrabold text-sgi-navy">
                    {phone}
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
