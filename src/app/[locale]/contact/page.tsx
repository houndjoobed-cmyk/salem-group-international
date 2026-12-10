import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  getPublishedServices,
  getSeoSettings,
  getSiteSettings,
} from "@/lib/data/public";
import { localized } from "@/lib/i18n-helpers";
import { buildPageMetadata, getCanonicalBaseUrl } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildTypedWebPageSchema,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/shared/page-banner";
import { ContactForm } from "@/components/contact/contact-form";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Mailbox } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return buildPageMetadata({
    locale,
    path: "/contact",
    title: isEn
      ? "Contact & Engineering Quote Request"
      : "Contact & Demande de Devis BTP",
    description: isEn
      ? "Request a technical quote or subcontracting partnership with SALEM GROUP INTERNATIONAL in Abomey-Calavi, Benin, WAEMU or international tenders."
      : "Contactez SALEM GROUP INTERNATIONAL à Abomey-Calavi (Bénin) pour un devis voirie, assainissement, préfabrication ou sous-traitance d'appels d'offres.",
    badge: isEn ? "CONTACT" : "CONTACT & DEVIS",
    imageUrl: "/images/chantiers/equipe-prefabrication-hangar.jpeg",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("contactPage");
  const tNav = await getTranslations("nav");

  const [settings, serviceRows, seo] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getSeoSettings(),
  ]);
  const baseUrl = getCanonicalBaseUrl(seo);

  const address = settings
    ? locale === "en"
      ? settings.addressEn
      : settings.addressFr
    : "Godomey Sèdégbé, Abomey-Calavi, Bénin";
  const hours = settings
    ? locale === "en"
      ? settings.hoursEn
      : settings.hoursFr
    : "Lun – Ven : 08h00 – 18h00";
  const mapUrl =
    settings?.mapEmbedUrl ||
    "https://www.google.com/maps?q=Godomey+Abomey-Calavi+Benin&output=embed";

  return (
    <>
      <JsonLd
        data={[
          buildTypedWebPageSchema({
            type: "ContactPage",
            name: t("title"),
            description: t("subtitle"),
            url: `${baseUrl}/${locale}/contact`,
            locale,
            baseUrl,
          }),
          buildBreadcrumbSchema(baseUrl, [
            { name: tNav("home"), path: `/${locale}` },
            { name: tNav("contact"), path: `/${locale}/contact` },
          ]),
        ]}
      />
      <PageBanner
        badge={t("badge")}
        title={t("title")}
        subtitle={t("subtitle")}
        breadcrumbCurrent={tNav("contact")}
        homeLabel={tNav("home")}
        imageUrl="/images/chantiers/equipe-prefabrication-hangar.jpeg"
      />

      <section className="py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="reveal-item lg:col-span-7">
                <ContactForm
                  services={serviceRows.map((s) => ({
                    slug: s.slug,
                    title: localized(s, "title", locale),
                  }))}
                />
              </div>

              <div className="reveal-item lg:col-span-5 space-y-6">
              <div className="rounded-none bg-sgi-navy text-white p-7 sm:p-8 space-y-5 shadow-xl">
                <h2 className="font-display text-xl font-black">
                  {t("infoTitle")}
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-sgi-red-bright shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase text-white/60">
                        {t("addressLabel")}
                      </div>
                      <div className="font-medium text-white/95">{address}</div>
                    </div>
                  </div>

                  {settings?.postalBox && (
                    <div className="flex items-start gap-3">
                      <Mailbox className="h-5 w-5 text-sgi-blue-bright shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] font-bold uppercase text-white/60">
                          {t("postalLabel")}
                        </div>
                        <div className="font-medium text-white/95">
                          {settings.postalBox}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-sgi-blue-bright shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase text-white/60">
                        {t("phonesLabel")}
                      </div>
                      <div className="space-y-0.5">
                        {(settings?.phones ?? ["(+229) 01 95 71 95 62"]).map(
                          (ph) => (
                            <a
                              key={ph}
                              href={`tel:${ph.replace(/[^+\d]/g, "")}`}
                              className="block font-semibold hover:text-sgi-blue-bright transition-colors"
                            >
                              {ph}
                            </a>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-sgi-blue-bright shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase text-white/60">
                        {t("emailLabel")}
                      </div>
                      <div className="space-y-0.5 break-all">
                        {(
                          settings?.emails ?? ["salemgrpupinternational@gmail.com"]
                        ).map((em) => (
                          <a
                            key={em}
                            href={`mailto:${em}`}
                            className="block font-semibold hover:text-sgi-blue-bright transition-colors"
                          >
                            {em}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-sgi-red-bright shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase text-white/60">
                        {t("hoursLabel")}
                      </div>
                      <div className="text-white/90">{hours}</div>
                    </div>
                  </div>

                  {settings && (
                    <div className="flex items-start gap-3 pt-2 border-t border-white/12">
                      <ShieldCheck className="h-5 w-5 text-sgi-blue-bright shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[11px] font-bold uppercase text-white/60">
                          {t("legalLabel")}
                        </div>
                        <div className="text-xs text-white/80">
                          RCCM : {settings.rccm} • IFU : {settings.ifu}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="overflow-hidden rounded-none border border-sgi-border bg-white sgi-card-shadow h-64">
                <iframe
                  title="SALEM GROUP INTERNATIONAL Map"
                  src={mapUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
