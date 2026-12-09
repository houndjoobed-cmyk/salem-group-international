"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  deleteResourceAction,
  upsertResourceAction,
  type ResourceKind,
} from "@/app/admin/(protected)/actions";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminSwitch,
  AdminTextarea,
  LangTabs,
} from "./ui";
import { ImageUploadField } from "./image-upload-field";

export interface FieldDef {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "image" | "boolean" | "select";
  bilingual?: boolean;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  defaultValue?: unknown;
}

interface ResourceManagerProps {
  kind: ResourceKind;
  title: string;
  description: string;
  items: Array<Record<string, unknown>>;
  fields: FieldDef[];
  primaryKey: string;
  secondaryKey?: string;
  imageKey?: string;
}

export function ResourceManager({
  kind,
  title,
  description,
  items,
  fields,
  primaryKey,
  secondaryKey,
  imageKey,
}: ResourceManagerProps) {
  const router = useRouter();
  const [editingItem, setEditingItem] = useState<Record<string, unknown> | null>(
    null
  );
  const [formState, setFormState] = useState<Record<string, unknown>>({});
  const [lang, setLang] = useState<"fr" | "en">("fr");
  const [saving, setSaving] = useState(false);

  function openCreate() {
    const initial: Record<string, unknown> = { id: 0 };
    for (const f of fields) {
      if (f.bilingual) {
        initial[`${f.name}Fr`] = f.defaultValue ?? "";
        initial[`${f.name}En`] = "";
      } else {
        initial[f.name] =
          f.defaultValue ??
          (f.type === "boolean" ? true : f.type === "number" ? 0 : "");
      }
    }
    setFormState(initial);
    setEditingItem(initial);
    setLang("fr");
  }

  function openEdit(item: Record<string, unknown>) {
    setFormState({ ...item });
    setEditingItem(item);
    setLang("fr");
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await upsertResourceAction(kind, formState);
      toast.success("Enregistré avec succès");
      setEditingItem(null);
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Erreur lors de l'enregistrement"
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Supprimer cet élément définitivement ?")) return;
    try {
      await deleteResourceAction(kind, id);
      toast.success("Élément supprimé");
      router.refresh();
    } catch {
      toast.error("Erreur lors de la suppression");
    }
  }

  const hasBilingual = fields.some((f) => f.bilingual);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-black">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <AdminButton onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>Ajouter</span>
        </AdminButton>
      </div>

      <AdminCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {imageKey && <th className="px-4 py-3">Aperçu</th>}
                <th className="px-4 py-3">Élément</th>
                {secondaryKey && <th className="px-4 py-3">Détail</th>}
                <th className="px-4 py-3">Ordre</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {items.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-muted-foreground"
                  >
                    Aucun élément enregistré.
                  </td>
                </tr>
              ) : (
                items.map((item) => {
                  const id = Number(item.id);
                  const imgVal = imageKey ? String(item[imageKey] ?? "") : "";
                  const hasPublished = typeof item.published === "boolean";
                  return (
                    <tr
                      key={id}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      {imageKey && (
                        <td className="px-4 py-3 w-20">
                          <div className="h-12 w-16 overflow-hidden rounded-lg border border-border bg-muted">
                            {imgVal && (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={imgVal}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            )}
                          </div>
                        </td>
                      )}
                      <td className="px-4 py-3 font-semibold max-w-sm">
                        <div className="line-clamp-2">
                          {String(item[primaryKey] ?? "")}
                        </div>
                        {hasPublished && (
                          <span
                            className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              item.published
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                : "bg-amber-500/15 text-amber-600"
                            }`}
                          >
                            {item.published ? "Publié" : "Brouillon"}
                          </span>
                        )}
                      </td>
                      {secondaryKey && (
                        <td className="px-4 py-3 text-xs text-muted-foreground max-w-xs">
                          <div className="line-clamp-2">
                            {String(item[secondaryKey] ?? "")}
                          </div>
                        </td>
                      )}
                      <td className="px-4 py-3 text-xs font-mono">
                        {item.sortOrder !== undefined
                          ? String(item.sortOrder)
                          : "-"}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <AdminButton
                            size="sm"
                            variant="outline"
                            onClick={() => openEdit(item)}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Éditer</span>
                          </AdminButton>
                          <AdminButton
                            size="sm"
                            variant="danger"
                            onClick={() => handleDelete(id)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </AdminButton>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </AdminCard>

      {/* Create / Edit Modal */}
      {editingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          onClick={() => setEditingItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4 mb-5">
              <div>
                <h2 className="font-display text-lg font-black">
                  {Number(formState.id) > 0 ? "Modifier" : "Nouvel élément"} —{" "}
                  {title}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                {hasBilingual && <LangTabs active={lang} onChange={setLang} />}
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="rounded-lg p-1.5 hover:bg-muted cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {fields.map((field) => {
                const key = field.bilingual
                  ? `${field.name}${lang === "fr" ? "Fr" : "En"}`
                  : field.name;
                const val = formState[key];

                if (field.type === "boolean") {
                  return (
                    <div key={field.name} className="pt-1">
                      <AdminSwitch
                        checked={Boolean(val)}
                        onChange={(next) =>
                          setFormState((s) => ({ ...s, [key]: next }))
                        }
                        label={field.label}
                      />
                    </div>
                  );
                }

                if (field.type === "image") {
                  return (
                    <ImageUploadField
                      key={field.name}
                      label={field.label}
                      value={String(val ?? "")}
                      onChange={(url) =>
                        setFormState((s) => ({ ...s, [key]: url }))
                      }
                    />
                  );
                }

                if (field.type === "select") {
                  return (
                    <div key={field.name} className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        {field.label}
                      </label>
                      <select
                        value={String(val ?? "")}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, [key]: e.target.value }))
                        }
                        className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm"
                      >
                        {(field.options ?? []).map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (field.type === "textarea") {
                  return (
                    <div key={key} className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        {field.label}{" "}
                        {field.bilingual ? `(${lang.toUpperCase()})` : ""}
                      </label>
                      <AdminTextarea
                        rows={4}
                        required={field.required && (!field.bilingual || lang === "fr")}
                        value={String(val ?? "")}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, [key]: e.target.value }))
                        }
                      />
                    </div>
                  );
                }

                return (
                  <div key={key} className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {field.label}{" "}
                      {field.bilingual ? `(${lang.toUpperCase()})` : ""}
                    </label>
                    <AdminInput
                      type={field.type === "number" ? "number" : "text"}
                      required={field.required && (!field.bilingual || lang === "fr")}
                      value={String(val ?? "")}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          [key]:
                            field.type === "number"
                              ? Number(e.target.value)
                              : e.target.value,
                        }))
                      }
                    />
                  </div>
                );
              })}

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <AdminButton
                  type="button"
                  variant="outline"
                  onClick={() => setEditingItem(null)}
                >
                  Annuler
                </AdminButton>
                <AdminButton type="submit" disabled={saving}>
                  {saving ? "Enregistrement..." : "Enregistrer"}
                </AdminButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
