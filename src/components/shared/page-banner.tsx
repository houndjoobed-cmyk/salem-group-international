"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/navigation";
import { ChevronRight } from "lucide-react";
import { CharReveal } from "@/components/motion/char-reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PageBannerProps {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumbCurrent?: string;
  homeLabel?: string;
  imageUrl?: string;
}

export function PageBanner({
  title,
  subtitle,
  breadcrumbCurrent,
  homeLabel,
  imageUrl = "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
}: PageBannerProps) {
  const bannerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".banner-fade", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.fromTo(
        ".banner-bg-img",
        { yPercent: -6 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: bannerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    },
    { scope: bannerRef }
  );

  return (
    <section ref={bannerRef} className="w-full mb-8">
      <div className="relative w-full overflow-hidden rounded-none bg-[#071A3D] min-h-[300px] sm:min-h-[370px] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center text-white">
        {/* Background chantier photo with subtle parallax */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title}
          className="banner-bg-img absolute inset-0 h-[116%] -top-[6%] w-full object-cover object-center will-change-transform"
        />

        {/* Deep SGI blue translucent wash matching reference screenshot */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(7,26,61,0.78) 0%, rgba(3,70,156,0.74) 50%, rgba(7,26,61,0.82) 100%)",
          }}
        />

        {/* Centered clean title (char-reveal) & subtitle */}
        <div className="relative z-10 mx-auto max-w-4xl">
          <CharReveal
            as="h1"
            text={title}
            immediate
            className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-tight tracking-tight text-white"
          />
          <p className="banner-fade mt-3 sm:mt-4 mx-auto max-w-2xl text-sm sm:text-base lg:text-lg font-medium text-white/90 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Subtle bottom breadcrumb */}
        {homeLabel && breadcrumbCurrent && (
          <div className="banner-fade relative z-10 mt-6 flex items-center justify-center gap-1.5 text-[11px] font-medium text-white/70">
            <Link href="/" className="hover:text-white transition-colors">
              {homeLabel}
            </Link>
            <ChevronRight className="h-3 w-3 opacity-70" />
            <span className="text-white/95 font-semibold">
              {breadcrumbCurrent}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
