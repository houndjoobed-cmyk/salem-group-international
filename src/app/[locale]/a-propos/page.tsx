import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  getPageSectionsMap,
  getSeoSettings,
  getSiteSettings,
  getStats,
  getTeamMembers,
  getTimelineEvents,
} from "@/lib/data/public";
import { localized } from "@/lib/i18n-helpers";
import { buildPageMetadata, getCanonicalBaseUrl } from "@/lib/seo/metadata";
import {
  buildAboutPageSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { PageBanner } from "@/components/shared/page-banner";
import { ShieldCheck, Leaf, Clock, Award, Truck, Users } from "lucide-react";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { CharReveal } from "@/components/motion/char-reveal";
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
    path: "/a-propos",
    title: isEn
      ? "About SGI — Civil Engineering Since 2008"
      : "À propos de SGI — Génie Civil & BTP depuis 2008",
    description: isEn
      ? "Discover SALEM GROUP INTERNATIONAL (SGI), Beninese public works contractor founded in 2008 in Abomey-Calavi: QHSE policy, equipment fleet, and leadership team."
      : "Découvrez SALEM GROUP INTERNATIONAL (SGI), entreprise générale de BTP fondée en 2008 à Abomey-Calavi : politique QHSE, parc matériel, usine de préfabrication et équipe dirigeante.",
    badge: isEn ? "ABOUT SGI" : "À PROPOS",
    imageUrl: "/images/chantiers/betonnage-terre-plein-toupie.jpeg",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("aboutPage");
  const tNav = await getTranslations("nav");

  const [settings, sectionsMap, timeline, stats, team, seo] = await Promise.all([
    getSiteSettings(),
    getPageSectionsMap(),
    getTimelineEvents(),
    getStats(),
    getTeamMembers(),
    getSeoSettings(),
  ]);
  const baseUrl = getCanonicalBaseUrl(seo);

  const about = sectionsMap.about;
  const equipment = sectionsMap.equipment;
  const equipData = (equipment?.data ?? {}) as {
    items?: Array<{
      titleFr: string;
      titleEn: string;
      detailFr: string;
      detailEn: string;
    }>;
  };

  const qhseCards = [
    {
      icon: Award,
      titleFr: "Qualité",
      titleEn: "Quality",
      textFr:
        "Respect des plans et du CCTP, contrôle des bétons à chaque livraison, traçabilité par fiches de contrôle et PV de réception.",
      textEn:
        "Strict adherence to drawings and specifications, concrete testing at every pour, QA/QC logs and acceptance reports.",
    },
    {
      icon: ShieldCheck,
      titleFr: "Sécurité",
      titleEn: "Safety",
      textFr:
        "Équipements de protection obligatoires, sensibilisation quotidienne, balisage des zones sous circulation, premiers secours sur chaque chantier.",
      textEn:
        "Mandatory PPE, daily toolbox talks, active traffic-zone demarcation, and first-aid readiness on every site.",
    },
    {
      icon: Leaf,
      titleFr: "Environnement",
      titleEn: "Environment",
      textFr:
        "Gestion des déchets et des laitances, limitation des poussières et du bruit, remise en état des emprises.",
      textEn:
        "Waste and slurry management, dust and noise mitigation, and full site restoration upon completion.",
    },
    {
      icon: Clock,
      titleFr: "Délais",
      titleEn: "Schedule",
      textFr:
        "Planification des cadences, deux extrudeuses en relais, mobilisation rapide depuis Abomey-Calavi.",
      textEn:
        "Output scheduling, dual extruders for uninterrupted relay, and fast mobilization from Abomey-Calavi.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          buildAboutPageSchema(baseUrl, team, locale),
          buildBreadcrumbSchema(baseUrl, [
            { name: tNav("home"), path: `/${locale}` },
            { name: tNav("about"), path: `/${locale}/a-propos` },
          ]),
        ]}
      />
      <PageBanner
        badge={t("badge")}
        title={t("title")}
        subtitle={t("subtitle")}
        breadcrumbCurrent={tNav("about")}
        homeLabel={tNav("home")}
        imageUrl={
          about?.imageUrl || "/images/chantiers/betonnage-terre-plein-toupie.jpeg"
        }
      />

      {/* Intro + Stats */}
      <section className="py-10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-base text-sgi-navy leading-relaxed font-medium">
                {about ? localized(about, "body", locale) : ""}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                {stats.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-none border border-sgi-border bg-white p-4 sgi-card-shadow"
                  >
                    <div className="font-display text-2xl font-black text-sgi-blue">
                      <AnimatedCounter
                        value={st.value}
                        suffix={st.suffix}
                        locale={locale}
                        suffixClassName="text-sgi-red text-base ml-0.5"
                      />
                    </div>
                    <div className="text-[11px] text-muted-foreground font-medium mt-1">
                      {localized(st, "label", locale)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 overflow-hidden rounded-none border border-sgi-border sgi-card-shadow aspect-[16/10]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  about?.imageUrl ||
                  "/images/chantiers/betonnage-terre-plein-toupie.jpeg"
                }
                alt="SALEM GROUP INTERNATIONAL"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline 2008 -> 2026 */}
      <section className="py-14 bg-white border-y border-sgi-border">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sgi-blue">
              {t("timelineEyebrow")}
            </span>
            <CharReveal
              as="h2"
              text={t("timelineTitle")}
              className="mt-2 font-display text-3xl font-black text-sgi-navy"
            />
          </div>

          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {timeline.map((ev) => (
                <div
                  key={ev.id}
                  className="reveal-item rounded-none border border-sgi-border bg-sgi-surface p-6"
                >
                  <span className="inline-block rounded-none sgi-gradient-red px-3.5 py-1 text-xs font-extrabold text-white mb-3">
                    {ev.year}
                  </span>
                  <p className="text-sm text-sgi-navy leading-relaxed font-medium">
                    {localized(ev, "text", locale)}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* QHSE Section */}
      <section className="py-14">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-none bg-sgi-navy p-8 sm:p-12 text-white">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sgi-blue-bright">
                {t("qhseEyebrow")}
              </span>
              <h2 className="mt-2 font-display text-3xl font-black">
                {t("qhseTitle")}
              </h2>
              <p className="mt-2 text-sm text-white/75 italic">
                “{t("qhseQuote")}”
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {qhseCards.map((c, idx) => {
                const Icon = c.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-none border border-white/12 bg-sgi-navy-card p-6"
                  >
                    <Icon className="h-7 w-7 text-sgi-red-bright mb-3" />
                    <h3 className="font-display text-base font-extrabold">
                      {locale === "en" ? c.titleEn : c.titleFr}
                    </h3>
                    <p className="mt-2 text-xs text-white/75 leading-relaxed">
                      {locale === "en" ? c.textEn : c.textFr}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Equipment & Team & Legal Identity */}
      <section className="py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-sgi-blue">
              {t("equipmentEyebrow")}
            </span>
            <h2 className="mt-2 font-display text-3xl font-black text-sgi-navy">
              {t("equipmentTitle")}
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {(equipData.items ?? []).map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-none border border-sgi-border bg-white p-6 sgi-card-shadow"
                >
                  <Truck className="h-6 w-6 text-sgi-blue mb-3" />
                  <h3 className="font-display text-base font-extrabold text-sgi-navy">
                    {locale === "en" ? item.titleEn : item.titleFr}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {locale === "en" ? item.detailEn : item.detailFr}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-none border border-sgi-border bg-white p-6 sm:p-8 sgi-card-shadow">
              <div className="flex items-center gap-2 text-sgi-blue mb-4">
                <Users className="h-5 w-5" />
                <h3 className="font-display text-xl font-black text-sgi-navy">
                  {locale === "en"
                    ? "Key Site Leadership"
                    : "Encadrement technique"}
                </h3>
              </div>
              <div className="divide-y divide-sgi-border">
                {team.map((m) => (
                  <div
                    key={m.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <div>
                      <div className="font-display text-sm font-extrabold text-sgi-navy">
                        {m.name}
                      </div>
                      <div className="text-xs text-sgi-blue font-semibold">
                        {localized(m, "role", locale)}
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {localized(m, "qualification", locale)} ({m.yearsExperience}{" "}
                      {locale === "en" ? "yrs" : "ans"})
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {settings && (
              <div className="lg:col-span-5 rounded-none border border-sgi-border bg-sgi-surface p-6 sm:p-8">
                <span className="text-xs font-extrabold uppercase tracking-widest text-sgi-red">
                  {t("legalEyebrow")}
                </span>
                <h3 className="mt-2 font-display text-xl font-black text-sgi-navy mb-5">
                  {t("legalTitle")}
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-bold text-muted-foreground uppercase">
                      Raison sociale
                    </dt>
                    <dd className="font-bold text-sgi-navy">
                      {settings.companyName} — Capital {settings.capital}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold text-muted-foreground uppercase">
                      Siège social
                    </dt>
                    <dd className="text-sgi-navy">
                      {locale === "en"
                        ? settings.addressEn
                        : settings.addressFr}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold text-muted-foreground uppercase">
                      RCCM / IFU
                    </dt>
                    <dd className="font-semibold text-sgi-navy">
                      {settings.rccm} • IFU {settings.ifu}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold text-muted-foreground uppercase">
                      Boîte postale
                    </dt>
                    <dd className="text-sgi-navy">{settings.postalBox}</dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
