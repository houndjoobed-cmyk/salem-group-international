"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { TiltCard } from "@/components/motion/tilt-card";

interface GalleryGridItem {
  id: number;
  imageUrl: string;
  caption: string;
  category: string;
}

const CATEGORIES = [
  "all",
  "assainissement",
  "voirie",
  "prefabrication",
  "extrusion",
  "talus",
] as const;

export function GalleryGrid({ items }: { items: GalleryGridItem[] }) {
  const t = useTranslations("galleryPage");
  const tCommon = useTranslations("common");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selected, setSelected] = useState<GalleryGridItem | null>(null);

  const filtered =
    activeCategory === "all"
      ? items
      : items.filter((it) => it.category === activeCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-none px-5 py-2 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer",
              activeCategory === cat
                ? "sgi-gradient-blue text-white sgi-glow-blue"
                : "border border-sgi-border bg-white text-sgi-navy hover:border-sgi-blue"
            )}
          >
            {cat === "all" ? t("all") : t(`categories.${cat}`)}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <TiltCard
            key={item.id}
            className="border border-sgi-border bg-white sgi-card-shadow overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setSelected(item)}
              className="w-full h-full flex flex-col text-left cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-sgi-navy/0 group-hover:bg-sgi-navy/35 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity flex h-11 w-11 items-center justify-center rounded-none bg-white text-sgi-navy shadow-lg">
                    <ZoomIn className="h-5 w-5" />
                  </span>
                </div>
              </div>
              <div className="p-4 w-full flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-sgi-navy line-clamp-1">
                  {item.caption}
                </p>
                <span className="shrink-0 rounded-none bg-sgi-surface px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-sgi-blue">
                  {item.category}
                </span>
              </div>
            </button>
          </TiltCard>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-sgi-navy/85 backdrop-blur-xs p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-none bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={tCommon("close")}
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-none bg-white/90 text-sgi-navy shadow-md hover:bg-sgi-red hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selected.imageUrl}
              alt={selected.caption}
              className="w-full max-h-[75vh] object-contain bg-slate-950"
            />
            <div className="p-5 flex items-center justify-between gap-3">
              <p className="font-display text-sm sm:text-base font-extrabold text-sgi-navy">
                {selected.caption}
              </p>
              <span className="rounded-none bg-sgi-blue/10 px-3 py-1 text-xs font-bold uppercase text-sgi-blue">
                {selected.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
