"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import NextLink from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

interface SiteFooterProps {
  settings: {
    companyName: string;
    phones: string[];
    emails: string[];
    addressFr: string;
    addressEn: string;
    rccm: string;
    ifu: string;
    capital: string;
    whatsappUrl: string;
    facebookUrl?: string;
    linkedinUrl?: string;
  };
  services: Array<{
    slug: string;
    titleFr: string;
    titleEn: string;
  }>;
}

export function SiteFooter({ settings, services }: SiteFooterProps) {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  const address = locale === "en" ? settings.addressEn : settings.addressFr;
  const whatsappHref = settings.whatsappUrl || "https://wa.me/22995719562";
  const facebookHref = settings.facebookUrl?.trim();
  const linkedinHref = settings.linkedinUrl?.trim();

  const quickLinks = [
    { href: "/a-propos", label: tNav("about") },
    { href: "/metiers", label: tNav("services") },
    { href: "/metiers/extrusion-beton", label: locale === "en" ? "Concrete Extrusion" : "Extrusion béton" },
    { href: "/references", label: tNav("projects") },
    { href: "/galerie", label: tNav("gallery") },
    { href: "/actualites", label: tNav("news") },
    { href: "/contact", label: tNav("contact") },
  ] as const;

  return (
    <footer className="relative mt-16 border-t-4 border-sgi-red bg-[#0C2661] text-white overflow-hidden rounded-none">
      {/* Subtle chantier photo background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/chantiers/equipe-betonnage-voirie-toupie.jpeg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0C2661]/90 via-[#0C2661]/85 to-[#071A3D]/95"
      />

      {/* Huge subtle watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-12 flex justify-center overflow-hidden"
      >
        <span className="font-display text-[88px] sm:text-[150px] lg:text-[210px] font-black uppercase tracking-tight text-white/[0.045] whitespace-nowrap leading-none">
          SALEM GROUP
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* 4 Clean Columns matching reference screenshot */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-white/15">
          {/* Col 1: Logo on white box + short summary + social icons */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block bg-white p-3 w-36 rounded-none shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-sgi.jpeg"
                alt={settings.companyName}
                className="h-14 w-full object-contain"
              />
            </Link>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xs">
              {t("brandSummary")}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-none border border-white/25 bg-white/5 text-white hover:bg-sgi-red hover:border-sgi-red transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>

              {facebookHref ? (
                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-none border border-white/25 bg-white/5 text-white hover:bg-sgi-red hover:border-sgi-red transition-colors"
                >
                  <FacebookIcon />
                </a>
              ) : (
                <Link
                  href="/contact"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-none border border-white/25 bg-white/5 text-white hover:bg-sgi-red hover:border-sgi-red transition-colors"
                >
                  <FacebookIcon />
                </Link>
              )}

              {linkedinHref ? (
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-none border border-white/25 bg-white/5 text-white hover:bg-sgi-red hover:border-sgi-red transition-colors"
                >
                  <LinkedinIcon />
                </a>
              ) : (
                <Link
                  href="/contact"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-none border border-white/25 bg-white/5 text-white hover:bg-sgi-red hover:border-sgi-red transition-colors"
                >
                  <LinkedinIcon />
                </Link>
              )}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">
              {t("quickLinksCol")}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">
              {t("servicesCol")}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
              {services.slice(0, 6).map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/metiers/${svc.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {locale === "en" && svc.titleEn ? svc.titleEn : svc.titleFr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & HQ with SGI Red icons */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold text-white">
              {t("contactHqCol")}
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sgi-red-bright shrink-0 mt-0.5" />
                <span className="leading-relaxed">{address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-sgi-red-bright shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {settings.phones.slice(0, 3).map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="block hover:text-white transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-sgi-red-bright shrink-0 mt-0.5" />
                <div className="space-y-1 break-all">
                  {settings.emails.slice(0, 2).map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block hover:text-white transition-colors"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p>
            © {new Date().getFullYear()} {settings.companyName}. {t("rights")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>
              {t("capitalLabel")} {settings.capital}
            </span>
            <span>•</span>
            <span>RCCM {settings.rccm}</span>
            <span>•</span>
            <span>IFU {settings.ifu}</span>
            <span>•</span>
            <NextLink
              href="/admin"
              className="text-white/60 hover:text-white transition-colors underline underline-offset-4"
            >
              {t("adminLink")}
            </NextLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
