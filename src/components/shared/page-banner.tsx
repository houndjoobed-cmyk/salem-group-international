import { Link } from "@/i18n/navigation";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  badge: string;
  title: string;
  subtitle: string;
  breadcrumbCurrent: string;
  homeLabel: string;
}

export function PageBanner({
  badge,
  title,
  subtitle,
  breadcrumbCurrent,
  homeLabel,
}: PageBannerProps) {
  return (
    <section className="pt-4 pb-8">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-sgi-navy px-6 py-12 sm:px-12 sm:py-16 text-white shadow-xl">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-2 text-xs text-white/65 mb-4">
              <Link href="/" className="hover:text-white transition-colors">
                {homeLabel}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-sgi-red-bright font-semibold">
                {breadcrumbCurrent}
              </span>
            </div>
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-sgi-blue-bright mb-4">
              {badge}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
              {title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
