"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import NextLink from "next/link";
import { subscribeNewsletter } from "@/app/actions/public";
import { MapPin, Phone, Mail, ShieldCheck } from "lucide-react";

interface SiteFooterProps {
  settings: {
    companyName: string;
    sloganFr: string;
    sloganEn: string;
    phones: string[];
    emails: string[];
    addressFr: string;
    addressEn: string;
    postalBox: string;
    rccm: string;
    ifu: string;
    hoursFr: string;
    hoursEn: string;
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
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const address = locale === "en" ? settings.addressEn : settings.addressFr;
  const hours = locale === "en" ? settings.hoursEn : settings.hoursFr;
  const slogan = locale === "en" ? settings.sloganEn : settings.sloganFr;

  async function handleNewsletterSubmit(formData: FormData) {
    setSubmitting(true);
    setStatusMessage(null);
    setIsError(false);
    try {
      const res = await subscribeNewsletter(formData);
      if (!res.ok) {
        setIsError(true);
        setStatusMessage(t("newsletterError"));
      } else if (res.status === "exists") {
        setStatusMessage(t("newsletterExists"));
      } else {
        setStatusMessage(t("newsletterSuccess"));
      }
    } catch {
      setIsError(true);
      setStatusMessage(t("newsletterError"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="mt-16 bg-sgi-navy text-white rounded-t-[28px] sm:rounded-t-[40px] overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top Columns matching template */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-white p-1 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-sgi.jpeg"
                  alt={settings.companyName}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-base font-black tracking-tight">
                  SALEM GROUP INTERNATIONAL
                </div>
                <div className="text-[11px] font-semibold tracking-[0.2em] text-sgi-blue-bright uppercase">
                  {slogan}
                </div>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {address} — {settings.postalBox}
            </p>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <ShieldCheck className="h-4 w-4 text-sgi-red shrink-0" />
              <span>
                RCCM : {settings.rccm} • IFU : {settings.ifu}
              </span>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              {t("companyCol")}
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/a-propos" className="hover:text-white transition-colors">
                  {tNav("about")}
                </Link>
              </li>
              <li>
                <Link href="/references" className="hover:text-white transition-colors">
                  {tNav("projects")}
                </Link>
              </li>
              <li>
                <Link href="/galerie" className="hover:text-white transition-colors">
                  {tNav("gallery")}
                </Link>
              </li>
              <li>
                <Link href="/actualites" className="hover:text-white transition-colors">
                  {tNav("news")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  {tNav("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              {t("servicesCol")}
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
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

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              {t("contactCol")}
            </h3>
            <div className="space-y-2.5 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sgi-red shrink-0 mt-0.5" />
                <span>Godomey Sèdégbé, Abomey-Calavi, Bénin</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-sgi-blue-bright shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  {settings.phones.map((phone) => (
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
                <Mail className="h-4 w-4 text-sgi-blue-bright shrink-0 mt-0.5" />
                <div className="space-y-0.5 break-all">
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
              <p className="text-xs text-white/60 pt-1">{hours}</p>
            </div>
          </div>
        </div>

        {/* Newsletter Bar matching template */}
        <div className="py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-white/10">
          <h4 className="font-display text-lg sm:text-xl font-extrabold max-w-md leading-snug">
            {t("newsletterTitle")}
          </h4>
          <div className="w-full lg:w-auto lg:min-w-[440px]">
            <form
              action={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                name="email"
                required
                placeholder={t("newsletterPlaceholder")}
                className="flex-1 rounded-full bg-white px-5 py-3 text-sm text-sgi-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sgi-blue-bright"
              />
              <button
                type="submit"
                disabled={submitting}
                className="rounded-full sgi-gradient-red px-7 py-3 text-sm font-bold text-white sgi-glow-red hover:opacity-95 transition-opacity disabled:opacity-60 cursor-pointer"
              >
                {t("newsletterBtn")}
              </button>
            </form>
            {statusMessage && (
              <p
                className={`mt-2 text-xs font-medium ${
                  isError ? "text-red-300" : "text-emerald-300"
                }`}
              >
                {statusMessage}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {settings.companyName}. {t("rights")}
          </p>
          <NextLink
            href="/admin"
            className="hover:text-white transition-colors underline underline-offset-4"
          >
            {t("adminLink")}
          </NextLink>
        </div>
      </div>
    </footer>
  );
}
