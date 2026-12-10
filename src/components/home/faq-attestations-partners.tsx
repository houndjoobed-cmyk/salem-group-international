"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/navigation";
import {
  ChevronDown,
  Play,
  Star,
  ArrowUpRight,
  Award,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CharReveal } from "@/components/motion/char-reveal";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { TiltCard } from "@/components/motion/tilt-card";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

interface TestimonialItem {
  id: number;
  author: string;
  organization: string;
  quote: string;
}

interface StatItem {
  id: number;
  value: string;
  suffix: string;
  label: string;
}

interface PartnerItem {
  id: number;
  name: string;
  type: string;
  subtitle: string;
}

export function FaqAttestationsPartners({
  locale = "fr",
  faqs,
  testimonials,
  stats,
  partners,
  featureImageUrl,
}: {
  locale?: string;
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  stats: StatItem[];
  partners: PartnerItem[];
  featureImageUrl: string;
}) {
  const t = useTranslations("home");
  const [openFaq, setOpenFaq] = useState<number>(faqs[0]?.id ?? 0);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".stat-box", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        scrollTrigger: {
          trigger: ".stats-row",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {/* Shared Split Block: Photo left + Dark Navy FAQ Accordion right */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            {/* Left Photo Card */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-none min-h-[360px] sgi-card-shadow">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featureImageUrl || "/images/chantiers/levage-camion-grue.jpeg"}
                alt="Chantier SALEM GROUP INTERNATIONAL"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sgi-navy/75 via-transparent to-transparent" />
              <Link
                href="/galerie"
                className="absolute bottom-6 left-1/2 -translate-x-1/2 inline-flex items-center gap-2.5 rounded-none bg-white px-5 py-2.5 text-xs font-extrabold text-sgi-navy shadow-xl hover:scale-105 transition-transform whitespace-nowrap"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-none sgi-gradient-red text-white">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                <span>{t("faqWatchBtn")}</span>
              </Link>
            </div>

            {/* Right Dark Navy FAQ Card */}
            <div className="lg:col-span-7 rounded-none bg-sgi-navy p-7 sm:p-10 text-white flex flex-col justify-between shadow-2xl">
              <div className="mb-6">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-sgi-blue-bright">
                  {t("faqEyebrow")}
                </span>
                <CharReveal
                  as="h2"
                  text={t("faqTitle")}
                  className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-black leading-tight"
                />
              </div>

              <div className="divide-y divide-white/12">
                {faqs.map((faq) => {
                  const isOpen = openFaq === faq.id;
                  return (
                    <div key={faq.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? 0 : faq.id)}
                        className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-display text-sm sm:text-base font-bold text-white">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-sgi-red-bright transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed pr-6">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Attestations de bonne exécution & Animated Stats */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sgi-blue">
              {t("testimonialsEyebrow")}
            </span>
            <CharReveal
              as="h2"
              text={t("testimonialsTitle")}
              className="mt-2 font-display text-3xl sm:text-4xl font-black text-sgi-navy"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <TiltCard
                key={item.id}
                className="flex flex-col justify-between rounded-none border border-sgi-border bg-white p-7 sgi-card-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-none bg-sgi-blue/10 px-3 py-1 text-[11px] font-bold text-sgi-blue">
                      <Award className="h-3.5 w-3.5" />
                      <span>{item.author}</span>
                    </span>
                    <div className="flex items-center gap-0.5 text-sgi-red">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-sgi-navy/85 leading-relaxed italic">
                    “{item.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-sgi-border">
                  <div className="font-display text-xs font-extrabold text-sgi-navy">
                    {item.organization}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Centered CTA & Trust Row matching template */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-none bg-sgi-navy pl-7 pr-2 py-2 text-xs font-extrabold text-white shadow-xl hover:bg-sgi-blue transition-colors"
            >
              <span>{t("testimonialsCta")}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-none sgi-gradient-red text-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-sgi-blue" />
                {t("statsTrusted")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-sgi-red" />
                {t("statsWorldBank")}
              </span>
            </div>
          </div>

          {/* Key Stats Band */}
          <div className="stats-row mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((st) => (
              <div
                key={st.id}
                className="stat-box rounded-none border border-sgi-border bg-white p-5 text-center sgi-card-shadow"
              >
                <div className="font-display text-2xl sm:text-3xl font-black text-sgi-blue">
                  <AnimatedCounter
                    value={st.value}
                    suffix={st.suffix}
                    locale={locale}
                  />
                </div>
                <div className="mt-1.5 text-[11px] font-semibold text-muted-foreground leading-snug">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Typographic Wordmark Band */}
      <section className="py-10 border-y border-sgi-border bg-white/80">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="text-center text-[11px] font-extrabold uppercase tracking-[0.22em] text-muted-foreground mb-7">
            {t("partnersEyebrow")}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 items-center">
            {partners.map((p) => (
              <div
                key={p.id}
                title={p.subtitle}
                className="group rounded-none border border-transparent hover:border-sgi-border hover:bg-sgi-surface px-3 py-3 text-center transition-all"
              >
                <div className="font-display text-sm sm:text-base font-black tracking-tight text-slate-400 group-hover:text-sgi-blue transition-colors">
                  {p.name}
                </div>
                <div className="text-[10px] font-medium text-slate-400 group-hover:text-sgi-red transition-colors truncate">
                  {p.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
