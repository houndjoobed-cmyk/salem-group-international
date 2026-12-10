"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Bot,
  CheckCircle2,
  ExternalLink,
  Globe,
  MapPin,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { updateSeoSettingsAction } from "@/app/admin/(protected)/actions";
import type { SeoSettingsData } from "@/lib/seo/defaults";
import { AdminButton, AdminCard, AdminInput, AdminTextarea } from "./ui";

const DIAGNOSTIC_LINKS = [
  { href: "/sitemap.xml", label: "Sitemap XML" },
  { href: "/robots.txt", label: "Robots.txt (SEO + IA)" },
  { href: "/llms.txt", label: "GEO /llms.txt" },
  { href: "/llms-full.txt", label: "GEO /llms-full.txt" },
  { href: "/api/og", label: "Carte OpenGraph (/api/og)" },
];

export function SeoEditor({ seo }: { seo: SeoSettingsData }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [previewLocale, setPreviewLocale] = useState<"fr" | "en">("fr");

  const [form, setForm] = useState({
    id: seo.id,
    siteUrl: seo.siteUrl,
    defaultTitleFr: seo.defaultTitleFr,
    defaultTitleEn: seo.defaultTitleEn,
    defaultDescriptionFr: seo.defaultDescriptionFr,
    defaultDescriptionEn: seo.defaultDescriptionEn,
    keywordsFr: seo.keywordsFr,
    keywordsEn: seo.keywordsEn,
    ogTaglineFr: seo.ogTaglineFr,
    ogTaglineEn: seo.ogTaglineEn,
    googleVerification: seo.googleVerification,
    bingVerification: seo.bingVerification,
    yandexVerification: seo.yandexVerification,
    geoLatitude: seo.geoLatitude,
    geoLongitude: seo.geoLongitude,
    geoRegion: seo.geoRegion,
    geoPlacename: seo.geoPlacename,
    serviceAreasText: seo.serviceAreas.join("\n"),
    aiSummaryFr: seo.aiSummaryFr,
    aiSummaryEn: seo.aiSummaryEn,
    allowAiCrawlers: seo.allowAiCrawlers,
  });

  const activeTitle =
    previewLocale === "en" ? form.defaultTitleEn : form.defaultTitleFr;
  const activeDesc =
    previewLocale === "en"
      ? form.defaultDescriptionEn
      : form.defaultDescriptionFr;
  const activeTagline =
    previewLocale === "en" ? form.ogTaglineEn : form.ogTaglineFr;

  const ogPreviewSrc = useMemo(() => {
    const sp = new URLSearchParams();
    sp.set("title", activeTitle || "SALEM GROUP INTERNATIONAL");
    sp.set(
      "badge",
      previewLocale === "en"
        ? "BENIN • WAEMU • GLOBAL"
        : "BÉNIN • UEMOA • INTERNATIONAL"
    );
    sp.set("subtitle", activeTagline);
    sp.set("locale", previewLocale);
    return `/api/og?${sp.toString()}`;
  }, [activeTitle, activeTagline, previewLocale]);

  const checklist = [
    {
      label: "Domaine canonique configuré",
      ok: form.siteUrl.trim().length > 5,
    },
    {
      label: "Titres FR & EN définis",
      ok:
        form.defaultTitleFr.trim().length >= 15 &&
        form.defaultTitleEn.trim().length >= 15,
    },
    {
      label: "Méta-descriptions FR & EN",
      ok:
        form.defaultDescriptionFr.trim().length >= 50 &&
        form.defaultDescriptionEn.trim().length >= 50,
    },
    {
      label: "Mots-clés BTP & géo renseignés",
      ok: form.keywordsFr.trim().length > 10 && form.keywordsEn.trim().length > 10,
    },
    {
      label: "Coordonnées GPS & zones d'intervention",
      ok:
        form.geoLatitude.trim().length > 0 &&
        form.geoLongitude.trim().length > 0 &&
        form.serviceAreasText.trim().length > 0,
    },
    {
      label: "Résumés GEO (/llms.txt) complets",
      ok:
        form.aiSummaryFr.trim().length >= 40 &&
        form.aiSummaryEn.trim().length >= 40,
    },
    {
      label: "Indexation moteurs IA activée",
      ok: form.allowAiCrawlers,
    },
    {
      label: "Vérification Search Console / Bing",
      ok:
        form.googleVerification.trim().length > 0 ||
        form.bingVerification.trim().length > 0,
    },
  ];
  const score = Math.round(
    (checklist.filter((c) => c.ok).length / checklist.length) * 100
  );

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateSeoSettingsAction({
        id: form.id,
        siteUrl: form.siteUrl,
        defaultTitleFr: form.defaultTitleFr,
        defaultTitleEn: form.defaultTitleEn,
        defaultDescriptionFr: form.defaultDescriptionFr,
        defaultDescriptionEn: form.defaultDescriptionEn,
        keywordsFr: form.keywordsFr,
        keywordsEn: form.keywordsEn,
        ogTaglineFr: form.ogTaglineFr,
        ogTaglineEn: form.ogTaglineEn,
        googleVerification: form.googleVerification,
        bingVerification: form.bingVerification,
        yandexVerification: form.yandexVerification,
        geoLatitude: form.geoLatitude,
        geoLongitude: form.geoLongitude,
        geoRegion: form.geoRegion,
        geoPlacename: form.geoPlacename,
        serviceAreas: form.serviceAreasText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        aiSummaryFr: form.aiSummaryFr,
        aiSummaryEn: form.aiSummaryEn,
        allowAiCrawlers: form.allowAiCrawlers,
      });

      if (!res.ok) {
        toast.error(res.error ?? "Erreur lors de la sauvegarde.");
      } else {
        toast.success("Paramètres SEO & GEO enregistrés.");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header & Score */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-black">
            SEO &amp; GEO (Moteurs de recherche &amp; IA)
          </h1>
          <p className="text-sm text-muted-foreground">
            Pilotez le référencement Google/Bing, le ciblage local (Bénin, UEMOA,
            International), les cartes OpenGraph et les fichiers GEO (/llms.txt).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="border border-border bg-card px-4 py-2 text-right">
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Score SEO / GEO
            </div>
            <div className="font-display text-xl font-black text-sgi-blue">
              {score}%
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostic Quick Links */}
      <AdminCard className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <Globe className="h-4 w-4 text-sgi-blue" />
          <span>Points d&apos;entrée publics générés dynamiquement :</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {DIAGNOSTIC_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-muted transition-colors"
            >
              <span>{item.label}</span>
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </a>
          ))}
        </div>
      </AdminCard>

      {/* Live Previews */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <AdminCard className="xl:col-span-6 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <Search className="h-4 w-4 text-sgi-blue" />
              <span>Aperçu Google (SERP)</span>
            </div>
            <div className="flex border border-border text-xs font-bold">
              <button
                type="button"
                onClick={() => setPreviewLocale("fr")}
                className={`px-3 py-1 cursor-pointer ${
                  previewLocale === "fr"
                    ? "bg-sgi-blue text-white"
                    : "bg-background text-muted-foreground"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setPreviewLocale("en")}
                className={`px-3 py-1 cursor-pointer ${
                  previewLocale === "en"
                    ? "bg-sgi-blue text-white"
                    : "bg-background text-muted-foreground"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <div className="border border-border bg-white p-4 text-slate-900 space-y-1.5">
            <div className="text-xs text-slate-600">
              {form.siteUrl || "https://sgi.bj"} &rsaquo; {previewLocale}
            </div>
            <div className="text-lg font-medium text-[#1a0dab] leading-snug line-clamp-2">
              {activeTitle}
            </div>
            <p className="text-xs text-[#4d5156] leading-relaxed line-clamp-3">
              {activeDesc}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-[11px] text-muted-foreground">
            <span>
              Titre : <strong>{activeTitle.length}</strong> car. (idéal 50–70)
            </span>
            <span>
              Description : <strong>{activeDesc.length}</strong> car. (idéal
              130–160)
            </span>
          </div>

          <div className="pt-2 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {checklist.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <CheckCircle2
                  className={`h-3.5 w-3.5 shrink-0 ${
                    item.ok ? "text-emerald-600" : "text-amber-500"
                  }`}
                />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard className="xl:col-span-6 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <Share2 className="h-4 w-4 text-sgi-red" />
              <span>Carte OpenGraph dynamique (LinkedIn / WhatsApp / X)</span>
            </div>
            <span className="text-[11px] font-bold uppercase text-muted-foreground">
              1200 × 630 px
            </span>
          </div>

          <div className="overflow-hidden border border-border bg-slate-950 aspect-[1200/630]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ogPreviewSrc}
              alt="Aperçu OpenGraph SGI"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Chaque page interne (/metiers, /references, /actualites...) génère
            automatiquement sa propre carte avec le logo transparent SGI.
          </p>
        </AdminCard>
      </div>

      {/* Form */}
      <form onSubmit={handleSave} className="space-y-6">
        <AdminCard className="p-6 space-y-5">
          <div className="flex items-center gap-2 font-display text-base font-bold">
            <Bot className="h-4 w-4 text-sgi-blue" />
            <span>Domaine canonique &amp; Politique GEO (Robots IA)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div>
              <label className="text-xs font-bold uppercase text-muted-foreground block mb-1">
                URL canonique officielle
              </label>
              <AdminInput
                value={form.siteUrl}
                onChange={(e) => setForm({ ...form, siteUrl: e.target.value })}
                placeholder="https://sgi.bj"
                required
              />
            </div>

            <label className="flex items-start gap-3 border border-border p-3 cursor-pointer hover:bg-muted/40 transition-colors">
              <input
                type="checkbox"
                checked={form.allowAiCrawlers}
                onChange={(e) =>
                  setForm({ ...form, allowAiCrawlers: e.target.checked })
                }
                className="mt-1 h-4 w-4 accent-sgi-blue"
              />
              <div>
                <div className="text-xs font-bold">
                  Autoriser tous les moteurs IA (ChatGPT, Perplexity, Claude, Gemini)
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Configure robots.txt pour GPTBot, OAI-SearchBot, PerplexityBot,
                  ClaudeBot et Google-Extended.
                </div>
              </div>
            </label>
          </div>
        </AdminCard>

        <AdminCard className="p-6 space-y-5">
          <div className="flex items-center gap-2 font-display text-base font-bold">
            <Globe className="h-4 w-4 text-sgi-blue" />
            <span>Balises Meta &amp; Mots-clés (Français &amp; Anglais)</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="space-y-3">
              <div className="text-xs font-black uppercase tracking-wider text-sgi-blue">
                Français (/fr)
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Méta-titre principal (FR)
                </label>
                <AdminInput
                  value={form.defaultTitleFr}
                  onChange={(e) =>
                    setForm({ ...form, defaultTitleFr: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Méta-description (FR)
                </label>
                <AdminTextarea
                  rows={3}
                  value={form.defaultDescriptionFr}
                  onChange={(e) =>
                    setForm({ ...form, defaultDescriptionFr: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Slogan carte OpenGraph (FR)
                </label>
                <AdminInput
                  value={form.ogTaglineFr}
                  onChange={(e) =>
                    setForm({ ...form, ogTaglineFr: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Mots-clés SEO (FR, séparés par des virgules)
                </label>
                <AdminTextarea
                  rows={3}
                  value={form.keywordsFr}
                  onChange={(e) =>
                    setForm({ ...form, keywordsFr: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-black uppercase tracking-wider text-sgi-red">
                English (/en)
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Default Meta Title (EN)
                </label>
                <AdminInput
                  value={form.defaultTitleEn}
                  onChange={(e) =>
                    setForm({ ...form, defaultTitleEn: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Meta Description (EN)
                </label>
                <AdminTextarea
                  rows={3}
                  value={form.defaultDescriptionEn}
                  onChange={(e) =>
                    setForm({ ...form, defaultDescriptionEn: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  OpenGraph Card Tagline (EN)
                </label>
                <AdminInput
                  value={form.ogTaglineEn}
                  onChange={(e) =>
                    setForm({ ...form, ogTaglineEn: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  SEO Keywords (EN, comma-separated)
                </label>
                <AdminTextarea
                  rows={3}
                  value={form.keywordsEn}
                  onChange={(e) =>
                    setForm({ ...form, keywordsEn: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        </AdminCard>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AdminCard className="p-6 space-y-4">
            <div className="flex items-center gap-2 font-display text-base font-bold">
              <MapPin className="h-4 w-4 text-sgi-red" />
              <span>SEO Local &amp; Zones d&apos;intervention (Schema.org)</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Latitude GPS
                </label>
                <AdminInput
                  value={form.geoLatitude}
                  onChange={(e) =>
                    setForm({ ...form, geoLatitude: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Longitude GPS
                </label>
                <AdminInput
                  value={form.geoLongitude}
                  onChange={(e) =>
                    setForm({ ...form, geoLongitude: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Code région ISO (ex: BJ-AQ)
                </label>
                <AdminInput
                  value={form.geoRegion}
                  onChange={(e) =>
                    setForm({ ...form, geoRegion: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Localité (Placename)
                </label>
                <AdminInput
                  value={form.geoPlacename}
                  onChange={(e) =>
                    setForm({ ...form, geoPlacename: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-muted-foreground block mb-1">
                Zones desservies (une zone par ligne : Bénin, UEMOA, International)
              </label>
              <AdminTextarea
                rows={6}
                value={form.serviceAreasText}
                onChange={(e) =>
                  setForm({ ...form, serviceAreasText: e.target.value })
                }
              />
            </div>
          </AdminCard>

          <div className="space-y-6">
            <AdminCard className="p-6 space-y-4">
              <div className="flex items-center gap-2 font-display text-base font-bold">
                <Sparkles className="h-4 w-4 text-sgi-blue" />
                <span>Résumés GEO pour LLM (/llms.txt &amp; JSON-LD)</span>
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Résumé exécutif IA (FR)
                </label>
                <AdminTextarea
                  rows={4}
                  value={form.aiSummaryFr}
                  onChange={(e) =>
                    setForm({ ...form, aiSummaryFr: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  AI Executive Summary (EN)
                </label>
                <AdminTextarea
                  rows={4}
                  value={form.aiSummaryEn}
                  onChange={(e) =>
                    setForm({ ...form, aiSummaryEn: e.target.value })
                  }
                />
              </div>
            </AdminCard>

            <AdminCard className="p-6 space-y-4">
              <div className="flex items-center gap-2 font-display text-base font-bold">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Codes de vérification (Search Consoles)</span>
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground block mb-1">
                  Google Search Console (token meta google-site-verification)
                </label>
                <AdminInput
                  value={form.googleVerification}
                  onChange={(e) =>
                    setForm({ ...form, googleVerification: e.target.value })
                  }
                  placeholder="Ex: a1b2c3d4e5f6..."
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-muted-foreground block mb-1">
                    Bing Webmaster (msvalidate.01)
                  </label>
                  <AdminInput
                    value={form.bingVerification}
                    onChange={(e) =>
                      setForm({ ...form, bingVerification: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-muted-foreground block mb-1">
                    Yandex Verification
                  </label>
                  <AdminInput
                    value={form.yandexVerification}
                    onChange={(e) =>
                      setForm({ ...form, yandexVerification: e.target.value })
                    }
                  />
                </div>
              </div>
            </AdminCard>
          </div>
        </div>

        <div className="flex justify-end">
          <AdminButton type="submit" disabled={saving}>
            {saving ? "Enregistrement..." : "Enregistrer la configuration SEO & GEO"}
          </AdminButton>
        </div>
      </form>
    </div>
  );
}
