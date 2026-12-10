"use client";

import { useState, useRef } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/navigation";
import { ArrowRight, X } from "lucide-react";
import { CharReveal } from "@/components/motion/char-reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StepItem {
  id: number;
  stepNumber: string;
  title: string;
  text: string;
}

interface TeamItem {
  id: number;
  name: string;
  role: string;
  qualification: string;
  yearsExperience: number;
  photoUrl: string;
}

export function ProcessAndTeamSection({
  steps,
  team,
}: {
  steps: StepItem[];
  team: TeamItem[];
}) {
  const t = useTranslations("home");
  const tCommon = useTranslations("common");
  const [selectedMember, setSelectedMember] = useState<TeamItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".step-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".steps-grid",
          start: "top 82%",
          once: true,
        },
      });
      gsap.from(".team-row", {
        x: -20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        scrollTrigger: {
          trigger: ".team-list",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {/* 4 Steps in Cooperation */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sgi-blue">
              {t("processEyebrow")}
            </span>
            <CharReveal
              as="h2"
              text={t("processTitle")}
              highlightText={t("processTitleHighlight")}
              highlightClassName="text-sgi-red"
              className="mt-2 font-display text-3xl sm:text-4xl font-black text-sgi-navy leading-tight"
            />
          </div>

          <div className="steps-grid mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.id}
                className="step-card relative border-t-2 border-sgi-border pt-6"
              >
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="sgi-outline-step font-display text-5xl sm:text-6xl font-black leading-none select-none">
                    {step.stepNumber}
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-sgi-red">
                    STEP
                  </span>
                </div>
                <h3 className="font-display text-base font-extrabold text-sgi-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center text-xs sm:text-sm text-muted-foreground">
            {t("processBottomText")}{" "}
            <Link
              href="/contact"
              className="font-extrabold text-sgi-red underline underline-offset-4 hover:text-sgi-blue"
            >
              {t("processBottomCta")}
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section ("NOS EXPERTS" Watermark + List Rows) */}
      <section className="relative py-12 lg:py-20 overflow-hidden">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="pointer-events-none select-none overflow-hidden mb-4">
            <div className="font-display text-5xl sm:text-7xl lg:text-[104px] font-black uppercase tracking-tight text-sgi-blue/[0.06] leading-none">
              {t("teamWatermark")}
            </div>
          </div>

          <div className="team-list divide-y divide-sgi-border border-y border-sgi-border bg-white/80 backdrop-blur-xs rounded-none px-4 sm:px-8">
            {team.map((member, idx) => (
              <button
                key={member.id}
                type="button"
                onClick={() => setSelectedMember(member)}
                className="team-row w-full py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left group cursor-pointer hover:bg-sgi-surface/70 -mx-4 px-4 sm:-mx-8 sm:px-8 transition-colors"
              >
                <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                  <span className="text-xs font-extrabold text-sgi-blue/50">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-xl sm:text-2xl lg:text-[26px] font-black text-sgi-navy group-hover:text-sgi-blue transition-colors">
                    {member.name}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                    / {member.role} • {member.yearsExperience}{" "}
                    {tCommon("yearsExp")}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sgi-navy group-hover:text-sgi-red transition-colors shrink-0">
                  <span>{t("teamReadMore")}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Profile Modal */}
        {selectedMember && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-sgi-navy/70 backdrop-blur-xs p-4"
            onClick={() => setSelectedMember(null)}
          >
            <div
              className="relative w-full max-w-lg rounded-none bg-white p-6 sm:p-8 sgi-card-shadow"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label={tCommon("close")}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-none border border-sgi-border hover:bg-sgi-surface cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                <div className="h-28 w-28 rounded-none overflow-hidden shrink-0 border border-sgi-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      selectedMember.photoUrl ||
                      "/images/chantiers/equipe-prefabrication-hangar.jpeg"
                    }
                    alt={selectedMember.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <span className="inline-block rounded-full bg-sgi-red/10 px-3 py-1 text-[11px] font-bold text-sgi-red uppercase tracking-wider">
                    {selectedMember.yearsExperience} {tCommon("yearsExp")}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-black text-sgi-navy">
                    {selectedMember.name}
                  </h3>
                  <p className="text-sm font-bold text-sgi-blue mt-0.5">
                    {selectedMember.role}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {selectedMember.qualification}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
