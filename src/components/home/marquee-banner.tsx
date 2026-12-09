"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";

export function MarqueeBanner() {
  const t = useTranslations("home");
  const text = t("marqueeText");

  return (
    <section
      aria-label="SGI Expertises"
      className="py-6 overflow-hidden border-y border-sgi-border/70 bg-white/70"
    >
      <div className="flex whitespace-nowrap animate-sgi-marquee">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="flex items-center gap-6 pr-6">
            <span className="sgi-outline-text font-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight">
              {text}
            </span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-sgi-blue/25 text-sgi-red shrink-0">
              <ArrowUpRight className="h-6 w-6" />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
