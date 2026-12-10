import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { getPublishedServices, getSiteSettings } from "@/lib/data/public";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { SiteLoader } from "@/components/shared/site-loader";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { AnalyticsTracker } from "@/components/shared/analytics-tracker";
import { ScrollProgress } from "@/components/motion/scroll-progress";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) {
    notFound();
  }

  const [messages, settings, services] = await Promise.all([
    getMessages(),
    getSiteSettings(),
    getPublishedServices(),
  ]);

  const fallbackSettings = settings ?? {
    companyName: "SALEM GROUP INTERNATIONAL SARL",
    sloganFr: "VISION • ACTION • EXCELLENCE",
    sloganEn: "VISION • ACTION • EXCELLENCE",
    phones: ["(+229) 01 95 71 95 62"],
    emails: ["salemgrpupinternational@gmail.com"],
    addressFr: "Godomey Sèdégbé, Abomey-Calavi, Bénin",
    addressEn: "Godomey Sèdégbé, Abomey-Calavi, Benin",
    postalBox: "072 BP 315 Cotonou",
    rccm: "RB/ABC/20 B 3072",
    ifu: "3202011407033",
    capital: "5 000 000 FCFA",
    hoursFr: "Lun – Ven : 08h00 – 18h00",
    hoursEn: "Mon – Fri: 08:00 AM – 06:00 PM",
    whatsappUrl: "https://wa.me/22995719562",
    facebookUrl: "",
    linkedinUrl: "",
  };

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <LenisProvider>
        <ScrollProgress />
        <AnalyticsTracker />
        <SiteLoader />
        <div className="flex min-h-screen flex-col sgi-noise-bg">
          <SiteHeader
            phone={fallbackSettings.phones[0] ?? "(+229) 01 95 71 95 62"}
            companyName={fallbackSettings.companyName}
          />
          <main className="flex-1">{children}</main>
          <SiteFooter settings={fallbackSettings} services={services} />
          <WhatsAppButton href={fallbackSettings.whatsappUrl} />
        </div>
      </LenisProvider>
    </NextIntlClientProvider>
  );
}
