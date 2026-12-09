"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updatePageSectionAction } from "@/app/admin/(protected)/actions";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminTextarea,
  LangTabs,
} from "./ui";
import { ImageUploadField } from "./image-upload-field";

interface SectionRow {
  id: number;
  key: string;
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
  bodyFr: string;
  bodyEn: string;
  imageUrl: string;
  secondaryImageUrl: string;
  ctaLabelFr: string;
  ctaLabelEn: string;
  ctaHref: string;
  data: Record<string, unknown>;
}

const LABELS: Record<string, string> = {
  hero: "Bannière Hero (Haut de page d'accueil)",
  about: "Section À propos (Collage + Vision/Action/Excellence)",
  extrusion_banner: "Section Extrusion béton",
  equipment: "Section Équipes & Moyens Matériels",
};

export function SectionsEditor({ sections }: { sections: SectionRow[] }) {
  const router = useRouter();
  const [selectedKey, setSelectedKey] = useState(sections[0]?.key ?? "hero");
  const current = sections.find((s) => s.key === selectedKey) ?? sections[0];

  const [lang, setLang] = useState<"fr" | "en">("fr");
  const [saving, setSaving] = useState(false);

  const [formByKey, setFormByKey] = useState<
    Record<string, SectionRow & { dataJson: string }>
  >(() =>
    Object.fromEntries(
      sections.map((s) => [
        s.key,
        { ...s, dataJson: JSON.stringify(s.data ?? {}, null, 2) },
      ])
    )
  );

  if (!current) return null;
  const state = formByKey[current.key];

  function updateField(field: string, value: string) {
    setFormByKey((prev) => ({
      ...prev,
      [current.key]: {
        ...prev[current.key],
        [field]: value,
      },
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updatePageSectionAction({
        id: state.id,
        titleFr: state.titleFr,
        titleEn: state.titleEn,
        subtitleFr: state.subtitleFr,
        subtitleEn: state.subtitleEn,
        bodyFr: state.bodyFr,
        bodyEn: state.bodyEn,
        imageUrl: state.imageUrl,
        secondaryImageUrl: state.secondaryImageUrl,
        ctaLabelFr: state.ctaLabelFr,
        ctaLabelEn: state.ctaLabelEn,
        ctaHref: state.ctaHref,
        dataJson: state.dataJson,
      });
      if (!res.ok) {
        toast.error(res.error || "Erreur de validation");
      } else {
        toast.success("Section mise à jour !");
        router.refresh();
      }
    } catch {
      toast.error("Erreur lors de la sauvegarde");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-black">
            Sections d&apos;accueil
          </h1>
          <p className="text-sm text-muted-foreground">
            Modifiez les titres, textes, images et données des blocs principaux.
          </p>
        </div>
        <LangTabs active={lang} onChange={setLang} />
      </div>

      <div className="flex flex-wrap gap-2">
        {sections.map((s) => (
          <AdminButton
            key={s.key}
            type="button"
            size="sm"
            variant={selectedKey === s.key ? "primary" : "outline"}
            onClick={() => setSelectedKey(s.key)}
          >
            {LABELS[s.key] ?? s.key}
          </AdminButton>
        ))}
      </div>

      <AdminCard className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase text-muted-foreground">
                Titre ({lang.toUpperCase()})
              </label>
              <AdminInput
                value={lang === "fr" ? state.titleFr : state.titleEn}
                onChange={(e) =>
                  updateField(lang === "fr" ? "titleFr" : "titleEn", e.target.value)
                }
                required={lang === "fr"}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase text-muted-foreground">
                Sous-titre / Badge ({lang.toUpperCase()})
              </label>
              <AdminInput
                value={lang === "fr" ? state.subtitleFr : state.subtitleEn}
                onChange={(e) =>
                  updateField(
                    lang === "fr" ? "subtitleFr" : "subtitleEn",
                    e.target.value
                  )
                }
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase text-muted-foreground">
              Texte principal ({lang.toUpperCase()})
            </label>
            <AdminTextarea
              rows={4}
              value={lang === "fr" ? state.bodyFr : state.bodyEn}
              onChange={(e) =>
                updateField(lang === "fr" ? "bodyFr" : "bodyEn", e.target.value)
              }
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase text-muted-foreground">
                Libellé bouton CTA ({lang.toUpperCase()})
              </label>
              <AdminInput
                value={lang === "fr" ? state.ctaLabelFr : state.ctaLabelEn}
                onChange={(e) =>
                  updateField(
                    lang === "fr" ? "ctaLabelFr" : "ctaLabelEn",
                    e.target.value
                  )
                }
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase text-muted-foreground">
                Lien CTA
              </label>
              <AdminInput
                value={state.ctaHref}
                onChange={(e) => updateField("ctaHref", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ImageUploadField
              label="Image principale"
              value={state.imageUrl}
              onChange={(url) => updateField("imageUrl", url)}
            />
            <ImageUploadField
              label="Image secondaire"
              value={state.secondaryImageUrl}
              onChange={(url) => updateField("secondaryImageUrl", url)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase text-muted-foreground">
              Données structurées (JSON — atouts, onglets, équipements)
            </label>
            <AdminTextarea
              rows={8}
              className="font-mono text-xs"
              value={state.dataJson}
              onChange={(e) => updateField("dataJson", e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <AdminButton type="submit" disabled={saving}>
              {saving ? "Enregistrement..." : "Enregistrer la section"}
            </AdminButton>
          </div>
        </form>
      </AdminCard>
    </div>
  );
}
