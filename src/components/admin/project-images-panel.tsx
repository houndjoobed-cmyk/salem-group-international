"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  addProjectImageAction,
  deleteProjectImageAction,
} from "@/app/admin/(protected)/actions";
import { AdminButton, AdminCard, AdminInput } from "./ui";
import { ImageUploadField } from "./image-upload-field";
import { Trash2, Plus } from "lucide-react";

interface ProjectOption {
  id: number;
  client: string;
  titleFr: string;
}

interface ProjectImageRow {
  id: number;
  projectId: number;
  imageUrl: string;
  captionFr: string;
  captionEn: string;
}

export function ProjectImagesPanel({
  projects,
  images,
}: {
  projects: ProjectOption[];
  images: ProjectImageRow[];
}) {
  const router = useRouter();
  const [projectId, setProjectId] = useState<number>(projects[0]?.id ?? 0);
  const [imageUrl, setImageUrl] = useState("");
  const [captionFr, setCaptionFr] = useState("");
  const [captionEn, setCaptionEn] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!projectId || !imageUrl) {
      toast.error("Sélectionnez un projet et une image.");
      return;
    }
    setSaving(true);
    try {
      await addProjectImageAction({
        projectId,
        imageUrl,
        captionFr,
        captionEn,
      });
      toast.success("Photo ajoutée au projet");
      setImageUrl("");
      setCaptionFr("");
      setCaptionEn("");
      router.refresh();
    } catch {
      toast.error("Erreur lors de l'ajout");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteProjectImageAction(id);
      toast.success("Photo retirée");
      router.refresh();
    } catch {
      toast.error("Erreur lors de la suppression");
    }
  }

  return (
    <AdminCard className="p-6 space-y-5">
      <div>
        <h2 className="font-display text-lg font-black">
          Photos complémentaires des projets
        </h2>
        <p className="text-xs text-muted-foreground">
          Ajoutez des photos affichées sur la page de détail d&apos;une référence.
        </p>
      </div>

      <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase text-muted-foreground">
            Projet
          </label>
          <select
            value={projectId}
            onChange={(e) => setProjectId(Number(e.target.value))}
            className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.client} — {p.titleFr.slice(0, 50)}
              </option>
            ))}
          </select>
        </div>

        <ImageUploadField
          label="Image du projet"
          value={imageUrl}
          onChange={setImageUrl}
        />

        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase text-muted-foreground">
            Légende (FR)
          </label>
          <AdminInput
            value={captionFr}
            onChange={(e) => setCaptionFr(e.target.value)}
            placeholder="Ex. Aire de préfabrication GDIZ"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase text-muted-foreground">
            Légende (EN)
          </label>
          <AdminInput
            value={captionEn}
            onChange={(e) => setCaptionEn(e.target.value)}
            placeholder="Ex. GDIZ precast yard"
          />
        </div>

        <div className="md:col-span-2 flex justify-end">
          <AdminButton type="submit" size="sm" disabled={saving}>
            <Plus className="h-3.5 w-3.5" />
            <span>Ajouter la photo au projet</span>
          </AdminButton>
        </div>
      </form>

      {images.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-3 border-t border-border">
          {images.map((img) => {
            const proj = projects.find((p) => p.id === img.projectId);
            return (
              <div
                key={img.id}
                className="flex items-center gap-3 rounded-xl border border-border p-2.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.imageUrl}
                  alt=""
                  className="h-12 w-16 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold truncate">
                    {proj?.client ?? "Projet"}
                  </div>
                  <div className="text-[11px] text-muted-foreground truncate">
                    {img.captionFr || "Sans légende"}
                  </div>
                </div>
                <AdminButton
                  size="sm"
                  variant="danger"
                  onClick={() => handleDelete(img.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </AdminButton>
              </div>
            );
          })}
        </div>
      )}
    </AdminCard>
  );
}
