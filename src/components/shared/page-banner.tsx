import { Link } from "@/i18n/navigation";
import { ChevronRight } from "lucide-react";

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
  return (
    <section className="w-full mb-8">
      <div className="relative w-full overflow-hidden rounded-none bg-[#071A3D] min-h-[300px] sm:min-h-[370px] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center text-white">
        {/* Background chantier photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Deep SGI blue translucent wash matching reference screenshot (no grid) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(7,26,61,0.78) 0%, rgba(3,70,156,0.74) 50%, rgba(7,26,61,0.82) 100%)",
          }}
        />

        {/* Centered clean title & subtitle */}
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-tight tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-3 sm:mt-4 mx-auto max-w-2xl text-sm sm:text-base lg:text-lg font-medium text-white/90 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Subtle bottom breadcrumb */}
        {homeLabel && breadcrumbCurrent && (
          <div className="relative z-10 mt-6 flex items-center justify-center gap-1.5 text-[11px] font-medium text-white/70">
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
