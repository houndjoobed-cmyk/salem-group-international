"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Phone, ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  phone: string;
  companyName: string;
}

export function SiteHeader({ phone, companyName }: SiteHeaderProps) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t("home") },
    { href: "/a-propos", label: t("about") },
    { href: "/metiers", label: t("services") },
    { href: "/references", label: t("projects") },
    { href: "/galerie", label: t("gallery") },
    { href: "/actualites", label: t("news") },
    { href: "/contact", label: t("contact") },
  ] as const;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-sgi-border/80">
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="relative h-12 w-12 overflow-hidden rounded-none border border-sgi-border bg-white p-1 shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-sgi.jpeg"
              alt={companyName}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-sm font-black tracking-tight text-sgi-navy">
              SALEM GROUP
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-sgi-blue uppercase mt-0.5">
              INTERNATIONAL
            </span>
          </div>
        </Link>

        {/* Center: Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden xl:flex items-center gap-1"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-none transition-colors",
                isActive(item.href)
                  ? "text-sgi-red bg-sgi-red/8"
                  : "text-sgi-navy/80 hover:text-sgi-blue hover:bg-sgi-surface"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Phone, Language Switcher, Red CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
            className="hidden md:flex items-center gap-2 text-xs font-semibold text-sgi-navy hover:text-sgi-blue transition-colors"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-sgi-border bg-sgi-surface text-sgi-blue">
              <Phone className="h-3.5 w-3.5" />
            </span>
            <span className="hidden 2xl:inline">{phone}</span>
          </a>

          {/* Language Switcher */}
          <div
            className="flex items-center rounded-full border border-sgi-border bg-sgi-surface p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Language switcher"
          >
            <Link
              href={pathname}
              locale="fr"
              className={cn(
                "px-2.5 py-1 rounded-full transition-all",
                locale === "fr"
                  ? "bg-sgi-blue text-white shadow-xs"
                  : "text-sgi-navy/70 hover:text-sgi-navy"
              )}
            >
              FR
            </Link>
            <Link
              href={pathname}
              locale="en"
              className={cn(
                "px-2.5 py-1 rounded-full transition-all",
                locale === "en"
                  ? "bg-sgi-blue text-white shadow-xs"
                  : "text-sgi-navy/70 hover:text-sgi-navy"
              )}
            >
              EN
            </Link>
          </div>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-none sgi-gradient-red sgi-glow-red pl-4 pr-1.5 py-1.5 text-xs font-bold text-white transition-transform hover:scale-[1.02]"
          >
            <span>{t("quote")}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-none bg-white text-sgi-red">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={t("menu")}
            className="xl:hidden flex h-10 w-10 items-center justify-center rounded-none border border-sgi-border bg-sgi-surface text-sgi-navy"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-sgi-border bg-white px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-none text-sm font-bold uppercase tracking-wide transition-colors",
                  isActive(item.href)
                    ? "bg-sgi-red/10 text-sgi-red"
                    : "text-sgi-navy hover:bg-sgi-surface"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-sgi-border flex items-center justify-between gap-3">
              <a
                href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                className="text-xs font-semibold text-sgi-blue"
              >
                {phone}
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-none sgi-gradient-red px-4 py-2 text-xs font-bold text-white"
              >
                <span>{t("quote")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
