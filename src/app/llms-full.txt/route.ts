import {
  getFaqs,
  getPartners,
  getProcessSteps,
  getPublishedPosts,
  getPublishedProjects,
  getPublishedServices,
  getSeoSettings,
  getSiteSettings,
  getStats,
  getTeamMembers,
  getTestimonials,
  getTimelineEvents,
} from "@/lib/data/public";
import { formatFcfa } from "@/lib/i18n-helpers";
import { getCanonicalBaseUrl } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export async function GET() {
  const [
    settings,
    seo,
    statsRows,
    services,
    projects,
    team,
    partnerRows,
    testimonialRows,
    faqRows,
    stepRows,
    timelineRows,
    posts,
  ] = await Promise.all([
    getSiteSettings(),
    getSeoSettings(),
    getStats(),
    getPublishedServices(),
    getPublishedProjects(),
    getTeamMembers(),
    getPartners(),
    getTestimonials(),
    getFaqs(),
    getProcessSteps(),
    getTimelineEvents(),
    getPublishedPosts(),
  ]);

  const baseUrl = getCanonicalBaseUrl(seo);
  const companyName = settings?.companyName || "SALEM GROUP INTERNATIONAL SARL";
  const lines: string[] = [
    `# SALEM GROUP INTERNATIONAL (SGI) — Documentation Complète / Complete Knowledge Base`,
    ``,
    `URL canonique : ${baseUrl}`,
    `Langues : Français (${baseUrl}/fr) & Anglais (${baseUrl}/en)`,
    ``,
    `## Présentation générale (FR)`,
    seo.aiSummaryFr || seo.defaultDescriptionFr,
    ``,
    `## Executive Summary (EN)`,
    seo.aiSummaryEn || seo.defaultDescriptionEn,
    ``,
    `## Informations légales & Contact`,
    `- Dénomination : ${companyName}`,
    `- Devise : ${settings?.sloganFr || "VISION • ACTION • EXCELLENCE"}`,
    `- Année de création : 2008`,
    `- Siège social : ${settings?.addressFr || "Godomey Sèdégbé, Abomey-Calavi, Bénin"}`,
    `- Boîte postale : ${settings?.postalBox || "072 BP 315 Cotonou"}`,
    `- Coordonnées GPS : ${seo.geoLatitude}, ${seo.geoLongitude} (${seo.geoPlacename})`,
    `- Téléphones : ${(settings?.phones ?? []).join(", ")}`,
    `- E-mails : ${(settings?.emails ?? []).join(", ")}`,
    `- WhatsApp : ${settings?.whatsappUrl || ""}`,
    `- RCCM : ${settings?.rccm || "RB/ABC/20 B 3072"}`,
    `- IFU : ${settings?.ifu || "3202011407033"}`,
    `- Capital social : ${settings?.capital || "5 000 000 FCFA"}`,
    `- Horaires : ${settings?.hoursFr || "Lun – Ven : 08h00 – 18h00"}`,
    `- Couverture géographique : ${seo.serviceAreas.join(" | ")}`,
    ``,
  ];

  if (statsRows.length > 0) {
    lines.push(`## Indicateurs de performance`);
    for (const s of statsRows) {
      lines.push(`- ${s.value}${s.suffix} — ${s.labelFr}${s.labelEn ? ` (${s.labelEn})` : ""}`);
    }
    lines.push(``);
  }

  if (services.length > 0) {
    lines.push(`## Métiers & Savoir-faire détaillés`);
    for (const s of services) {
      lines.push(`### ${s.titleFr}${s.titleEn ? ` / ${s.titleEn}` : ""}`);
      lines.push(`- Catégorie : ${s.categoryFr}`);
      lines.push(`- URL : ${baseUrl}/fr/metiers/${s.slug} | ${baseUrl}/en/metiers/${s.slug}`);
      lines.push(`- Résumé (FR) : ${s.excerptFr}`);
      if (s.excerptEn) lines.push(`- Summary (EN) : ${s.excerptEn}`);
      lines.push(s.contentFr);
      if (s.contentEn) lines.push(`\n${s.contentEn}`);
      lines.push(``);
    }
  }

  if (projects.length > 0) {
    lines.push(`## Références & Marchés exécutés`);
    for (const pr of projects) {
      lines.push(`### ${pr.titleFr}`);
      lines.push(`- Client : ${pr.client}`);
      lines.push(`- Période : ${pr.period}`);
      lines.push(`- Localisation : ${pr.location}`);
      if (pr.amountFcfa > 0) {
        lines.push(`- Montant indicatif : ${formatFcfa(pr.amountFcfa)} FCFA`);
      }
      if (pr.funder) lines.push(`- Bailleur / Financement : ${pr.funder}`);
      lines.push(`- URL : ${baseUrl}/fr/references/${pr.slug}`);
      lines.push(pr.descriptionFr);
      if (pr.descriptionEn) lines.push(pr.descriptionEn);
      lines.push(``);
    }
  }

  if (stepRows.length > 0) {
    lines.push(`## Méthodologie d'exécution (4 étapes)`);
    for (const st of stepRows) {
      lines.push(`- Étape ${st.stepNumber} — ${st.titleFr} : ${st.textFr}`);
    }
    lines.push(``);
  }

  if (timelineRows.length > 0) {
    lines.push(`## Historique (2008 – 2026)`);
    for (const tl of timelineRows) {
      lines.push(`- ${tl.year} : ${tl.textFr}`);
    }
    lines.push(``);
  }

  if (team.length > 0) {
    lines.push(`## Équipe dirigeante & Encadrement`);
    for (const m of team) {
      lines.push(
        `- ${m.name} — ${m.roleFr} (${m.qualificationFr}, ${m.yearsExperience} ans d'expérience)`
      );
    }
    lines.push(``);
  }

  if (partnerRows.length > 0) {
    lines.push(`## Clients, Entreprises partenaires & Bailleurs`);
    for (const pt of partnerRows) {
      lines.push(`- ${pt.name} (${pt.type}) : ${pt.subtitleFr}`);
    }
    lines.push(``);
  }

  if (testimonialRows.length > 0) {
    lines.push(`## Attestations & Recommandations`);
    for (const tm of testimonialRows) {
      lines.push(`- ${tm.author} (${tm.organization}) : "${tm.quoteFr}"`);
    }
    lines.push(``);
  }

  if (faqRows.length > 0) {
    lines.push(`## Questions fréquentes (FAQ)`);
    for (const f of faqRows) {
      lines.push(`### ${f.questionFr}`);
      lines.push(f.answerFr);
      if (f.questionEn && f.answerEn) {
        lines.push(`**EN — ${f.questionEn}**`);
        lines.push(f.answerEn);
      }
      lines.push(``);
    }
  }

  if (posts.length > 0) {
    lines.push(`## Actualités`);
    for (const p of posts) {
      lines.push(`### ${p.titleFr} (${p.publishedAt.toISOString().slice(0, 10)})`);
      lines.push(`- URL : ${baseUrl}/fr/actualites/${p.slug}`);
      lines.push(p.excerptFr);
      lines.push(``);
    }
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
