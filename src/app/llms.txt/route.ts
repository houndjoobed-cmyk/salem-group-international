import {
  getPublishedPosts,
  getPublishedProjects,
  getPublishedServices,
  getSeoSettings,
  getSiteSettings,
  getStats,
} from "@/lib/data/public";
import { getCanonicalBaseUrl } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export async function GET() {
  const [settings, seo, statsRows, services, projects, posts] =
    await Promise.all([
      getSiteSettings(),
      getSeoSettings(),
      getStats(),
      getPublishedServices(),
      getPublishedProjects(),
      getPublishedPosts(),
    ]);

  const baseUrl = getCanonicalBaseUrl(seo);
  const companyName = settings?.companyName || "SALEM GROUP INTERNATIONAL SARL";
  const phone = settings?.phones?.[0] || "(+229) 01 95 71 95 62";
  const email = settings?.emails?.[0] || "salemgrpupinternational@gmail.com";
  const address =
    settings?.addressFr || "Godomey Sèdégbé, Abomey-Calavi, Bénin";
  const rccm = settings?.rccm || "RB/ABC/20 B 3072";
  const ifu = settings?.ifu || "3202011407033";

  const lines: string[] = [
    `# SALEM GROUP INTERNATIONAL (SGI)`,
    ``,
    `> ${seo.aiSummaryFr || seo.defaultDescriptionFr}`,
    `>`,
    `> **English:** ${seo.aiSummaryEn || seo.defaultDescriptionEn}`,
    ``,
    `## Fiche d'identité / Corporate Profile`,
    `- **Raison sociale:** ${companyName}`,
    `- **Fondation:** 2008`,
    `- **Siège social:** ${address} (${settings?.postalBox || "072 BP 315 Cotonou"})`,
    `- **Téléphone / WhatsApp:** ${phone}`,
    `- **E-mail:** ${email}`,
    `- **RCCM:** ${rccm} | **IFU:** ${ifu} | **Capital:** ${settings?.capital || "5 000 000 FCFA"}`,
    `- **Zones d'intervention:** ${seo.serviceAreas.join(" ; ")}`,
    `- **Site officiel:** ${baseUrl}`,
    `- **Base de connaissances complète pour IA:** [llms-full.txt](${baseUrl}/llms-full.txt)`,
    ``,
  ];

  if (statsRows.length > 0) {
    lines.push(`## Chiffres clés / Key Metrics`);
    for (const s of statsRows) {
      lines.push(`- **${s.value}${s.suffix}** : ${s.labelFr}${s.labelEn ? ` / ${s.labelEn}` : ""}`);
    }
    lines.push(``);
  }

  lines.push(
    `## Pages principales / Core Pages`,
    `- [Accueil (FR)](${baseUrl}/fr) | [Home (EN)](${baseUrl}/en)`,
    `- [À propos & Équipe](${baseUrl}/fr/a-propos) | [About Us](${baseUrl}/en/a-propos)`,
    `- [Métiers & Services](${baseUrl}/fr/metiers) | [Services](${baseUrl}/en/metiers)`,
    `- [Références & Marchés](${baseUrl}/fr/references) | [Track Record](${baseUrl}/en/references)`,
    `- [Galerie chantiers](${baseUrl}/fr/galerie) | [Photo Gallery](${baseUrl}/en/galerie)`,
    `- [Actualités](${baseUrl}/fr/actualites) | [News](${baseUrl}/en/actualites)`,
    `- [Contact & Demande de devis](${baseUrl}/fr/contact) | [Contact & Quote](${baseUrl}/en/contact)`,
    ``
  );

  if (services.length > 0) {
    lines.push(`## Pôles d'expertise / Core Civil Engineering Services`);
    for (const s of services) {
      lines.push(
        `- [${s.titleFr}](${baseUrl}/fr/metiers/${s.slug}) (${s.categoryFr}): ${s.excerptFr}`
      );
    }
    lines.push(``);
  }

  if (projects.length > 0) {
    lines.push(`## Marchés & Références majeures / Featured Contracts`);
    for (const pr of projects) {
      lines.push(
        `- [${pr.titleFr}](${baseUrl}/fr/references/${pr.slug}) — Client: ${pr.client} (${pr.period}, ${pr.location}${pr.funder ? `, Financement: ${pr.funder}` : ""})`
      );
    }
    lines.push(``);
  }

  if (posts.length > 0) {
    lines.push(`## Dernières actualités / Latest News`);
    for (const post of posts.slice(0, 6)) {
      lines.push(
        `- [${post.titleFr}](${baseUrl}/fr/actualites/${post.slug}): ${post.excerptFr}`
      );
    }
    lines.push(``);
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
