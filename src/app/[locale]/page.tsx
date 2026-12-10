import type { Metadata } from "next";
import {
  getFaqs,
  getPageSectionsMap,
  getPartners,
  getProcessSteps,
  getPublishedPosts,
  getPublishedProjects,
  getPublishedServices,
  getSiteSettings,
  getStats,
  getTeamMembers,
  getTestimonials,
} from "@/lib/data/public";
import { localized } from "@/lib/i18n-helpers";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildFaqSchema, buildHowToSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { MarqueeBanner } from "@/components/home/marquee-banner";
import { ServicesCarousel } from "@/components/home/services-carousel";
import { ProcessAndTeamSection } from "@/components/home/process-team-section";
import { FaqAttestationsPartners } from "@/components/home/faq-attestations-partners";
import { GalleryAndNewsSection } from "@/components/home/gallery-news-section";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata({
    locale,
    path: "",
    absoluteTitle: true,
    badge: locale === "en" ? "BENIN • WAEMU • GLOBAL" : "BÉNIN • UEMOA • INTERNATIONAL",
    imageUrl: "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const [
    settings,
    sectionsMap,
    statsRows,
    serviceRows,
    projectRows,
    teamRows,
    partnerRows,
    testimonialRows,
    faqRows,
    postRows,
    stepRows,
  ] = await Promise.all([
    getSiteSettings(),
    getPageSectionsMap(),
    getStats(),
    getPublishedServices(),
    getPublishedProjects(),
    getTeamMembers(),
    getPartners(),
    getTestimonials(),
    getFaqs(),
    getPublishedPosts(),
    getProcessSteps(),
  ]);

  const hero = sectionsMap.hero;
  const about = sectionsMap.about;
  const equipment = sectionsMap.equipment;

  const heroData = (hero?.data ?? {}) as {
    slides?: string[];
    highlights?: Array<{
      titleFr: string;
      titleEn: string;
      textFr: string;
      textEn: string;
    }>;
  };

  const aboutData = (about?.data ?? {}) as {
    visionFr?: string;
    visionEn?: string;
    actionFr?: string;
    actionEn?: string;
    excellenceFr?: string;
    excellenceEn?: string;
    bulletsFr?: string[];
    bulletsEn?: string[];
  };

  const phone = settings?.phones?.[0] ?? "(+229) 01 95 71 95 62";

  return (
    <>
      <HeroSection
        locale={locale}
        badge={
          hero
            ? localized(hero, "subtitle", locale)
            : "VISION • ACTION • EXCELLENCE"
        }
        title={
          hero
            ? localized(hero, "title", locale)
            : "Ouvrages de voirie, assainissement et extrusion béton"
        }
        subtitle={hero ? localized(hero, "body", locale) : ""}
        ctaLabel={hero ? localized(hero, "ctaLabel", locale) : "Demander un devis"}
        ctaHref={hero?.ctaHref || "/contact"}
        imageUrl={
          hero?.imageUrl || "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg"
        }
        slides={heroData.slides}
        highlights={heroData.highlights ?? []}
      />

      <AboutSection
        locale={locale}
        title={about ? localized(about, "title", locale) : "Nous bâtissons depuis"}
        highlightYear={about ? localized(about, "subtitle", locale) : "2008"}
        body={about ? localized(about, "body", locale) : ""}
        imageUrl={
          about?.imageUrl || "/images/chantiers/betonnage-terre-plein-toupie.jpeg"
        }
        secondaryImageUrl={
          about?.secondaryImageUrl ||
          "/images/chantiers/equipe-prefabrication-hangar.jpeg"
        }
        ctaLabel={about ? localized(about, "ctaLabel", locale) : "En savoir plus"}
        ctaHref={about?.ctaHref || "/a-propos"}
        phone={phone}
        visionText={
          locale === "en" && aboutData.visionEn
            ? aboutData.visionEn
            : aboutData.visionFr ?? ""
        }
        actionText={
          locale === "en" && aboutData.actionEn
            ? aboutData.actionEn
            : aboutData.actionFr ?? ""
        }
        excellenceText={
          locale === "en" && aboutData.excellenceEn
            ? aboutData.excellenceEn
            : aboutData.excellenceFr ?? ""
        }
        bullets={
          locale === "en" && aboutData.bulletsEn?.length
            ? aboutData.bulletsEn
            : aboutData.bulletsFr ?? []
        }
      />

      <MarqueeBanner />

      <ServicesCarousel
        services={serviceRows.map((s) => ({
          id: s.id,
          slug: s.slug,
          title: localized(s, "title", locale),
          category: localized(s, "category", locale),
          excerpt: localized(s, "excerpt", locale),
          imageUrl: s.imageUrl,
        }))}
      />

      <ProcessAndTeamSection
        steps={stepRows.map((st) => ({
          id: st.id,
          stepNumber: st.stepNumber,
          title: localized(st, "title", locale),
          text: localized(st, "text", locale),
        }))}
        team={teamRows.map((m) => ({
          id: m.id,
          name: m.name,
          role: localized(m, "role", locale),
          qualification: localized(m, "qualification", locale),
          yearsExperience: m.yearsExperience,
          photoUrl: m.photoUrl,
        }))}
      />

      <FaqAttestationsPartners
        locale={locale}
        featureImageUrl={
          equipment?.imageUrl || "/images/chantiers/levage-camion-grue.jpeg"
        }
        faqs={faqRows.map((f) => ({
          id: f.id,
          question: localized(f, "question", locale),
          answer: localized(f, "answer", locale),
        }))}
        testimonials={testimonialRows.map((t) => ({
          id: t.id,
          author: t.author,
          organization: t.organization,
          quote: localized(t, "quote", locale),
        }))}
        stats={statsRows.map((st) => ({
          id: st.id,
          value: st.value,
          suffix: st.suffix,
          label: localized(st, "label", locale),
        }))}
        partners={partnerRows.map((p) => ({
          id: p.id,
          name: p.name,
          type: p.type,
          subtitle: localized(p, "subtitle", locale),
        }))}
      />

      <GalleryAndNewsSection
        locale={locale}
        projects={projectRows.map((p) => ({
          id: p.id,
          slug: p.slug,
          title: localized(p, "title", locale),
          client: p.client,
          period: p.period,
          amountFcfa: p.amountFcfa,
          funder: p.funder,
          description: localized(p, "description", locale),
          coverUrl: p.coverUrl,
        }))}
        posts={postRows.map((post) => ({
          id: post.id,
          slug: post.slug,
          title: localized(post, "title", locale),
          coverUrl: post.coverUrl,
          publishedAt: post.publishedAt.toISOString(),
        }))}
      />
      <JsonLd
        data={[
          ...(buildFaqSchema(faqRows, locale)
            ? [buildFaqSchema(faqRows, locale)!]
            : []),
          ...(buildHowToSchema(stepRows, locale)
            ? [buildHowToSchema(stepRows, locale)!]
            : []),
        ]}
      />
    </>
  );
}
