"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  changeAdminPasswordAction,
  updateSiteSettingsAction,
} from "@/app/admin/(protected)/actions";
import { AdminButton, AdminCard, AdminInput, AdminTextarea } from "./ui";

interface SettingsRow {
  id: number;
  companyName: string;
  sloganFr: string;
  sloganEn: string;
  phones: string[];
  emails: string[];
  addressFr: string;
  addressEn: string;
  postalBox: string;
  rccm: string;
  ifu: string;
  capital: string;
  hoursFr: string;
  hoursEn: string;
  whatsappUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
  mapEmbedUrl: string;
}

export function SettingsEditor({ settings }: { settings: SettingsRow }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    id: settings.id,
    companyName: settings.companyName,
    sloganFr: settings.sloganFr,
    sloganEn: settings.sloganEn,
    phonesText: settings.phones.join("\n"),
    emailsText: settings.emails.join("\n"),
    addressFr: settings.addressFr,
    addressEn: settings.addressEn,
    postalBox: settings.postalBox,
    rccm: settings.rccm,
    ifu: settings.ifu,
    capital: settings.capital,
    hoursFr: settings.hoursFr,
    hoursEn: settings.hoursEn,
    whatsappUrl: settings.whatsappUrl,
    facebookUrl: settings.facebookUrl ?? "",
    linkedinUrl: settings.linkedinUrl ?? "",
    mapEmbedUrl: settings.mapEmbedUrl,
  });

  const [pwForm, setPwForm] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [savingPw, setSavingPw] = useState(false);

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSiteSettingsAction(form);
      toast.success("Coordonnées enregistrées !");
      router.refresh();
    } catch {
      toast.error("Erreur lors de la sauvegarde");
    } finally {
      setSaving(false);
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setSavingPw(true);
    try {
      const res = await changeAdminPasswordAction(pwForm);
      if (!res.ok) {
        toast.error(res.error || "Erreur");
      } else {
        toast.success("Mot de passe modifié avec succès");
        setPwForm({ currentPassword: "", newPassword: "" });
      }
    } catch {
      toast.error("Erreur serveur");
    } finally {
      setSavingPw(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-black">
          Réglages & Coordonnées
        </h1>
        <p className="text-sm text-muted-foreground">
          Informations légales, téléphones, e-mails, carte et sécurité du compte.
        </p>
      </div>

      <AdminCard className="p-6">
        <form onSubmit={handleSaveSettings} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Raison sociale
              </label>
              <AdminInput
                value={form.companyName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, companyName: e.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Capital social
              </label>
              <AdminInput
                value={form.capital}
                onChange={(e) =>
                  setForm((f) => ({ ...f, capital: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Téléphones (un par ligne)
              </label>
              <AdminTextarea
                rows={3}
                value={form.phonesText}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phonesText: e.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                E-mails (un par ligne)
              </label>
              <AdminTextarea
                rows={3}
                value={form.emailsText}
                onChange={(e) =>
                  setForm((f) => ({ ...f, emailsText: e.target.value }))
                }
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Adresse (FR)
              </label>
              <AdminInput
                value={form.addressFr}
                onChange={(e) =>
                  setForm((f) => ({ ...f, addressFr: e.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Adresse (EN)
              </label>
              <AdminInput
                value={form.addressEn}
                onChange={(e) =>
                  setForm((f) => ({ ...f, addressEn: e.target.value }))
                }
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Boîte postale
              </label>
              <AdminInput
                value={form.postalBox}
                onChange={(e) =>
                  setForm((f) => ({ ...f, postalBox: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                RCCM
              </label>
              <AdminInput
                value={form.rccm}
                onChange={(e) =>
                  setForm((f) => ({ ...f, rccm: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                IFU
              </label>
              <AdminInput
                value={form.ifu}
                onChange={(e) =>
                  setForm((f) => ({ ...f, ifu: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Horaires (FR)
              </label>
              <AdminInput
                value={form.hoursFr}
                onChange={(e) =>
                  setForm((f) => ({ ...f, hoursFr: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Horaires (EN)
              </label>
              <AdminInput
                value={form.hoursEn}
                onChange={(e) =>
                  setForm((f) => ({ ...f, hoursEn: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Lien WhatsApp
              </label>
              <AdminInput
                value={form.whatsappUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, whatsappUrl: e.target.value }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                URL Google Maps Embed
              </label>
              <AdminInput
                value={form.mapEmbedUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, mapEmbedUrl: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Page Facebook (URL)
              </label>
              <AdminInput
                value={form.facebookUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, facebookUrl: e.target.value }))
                }
                placeholder="https://facebook.com/..."
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase text-muted-foreground">
                Page LinkedIn (URL)
              </label>
              <AdminInput
                value={form.linkedinUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, linkedinUrl: e.target.value }))
                }
                placeholder="https://linkedin.com/company/..."
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <AdminButton type="submit" disabled={saving}>
              {saving ? "Enregistrement..." : "Enregistrer les réglages"}
            </AdminButton>
          </div>
        </form>
      </AdminCard>

      <AdminCard className="p-6 max-w-xl">
        <h2 className="font-display text-lg font-black mb-4">
          Changer le mot de passe administrateur
        </h2>
        <form onSubmit={handleChangePassword} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-muted-foreground">
              Mot de passe actuel
            </label>
            <AdminInput
              type="password"
              required
              value={pwForm.currentPassword}
              onChange={(e) =>
                setPwForm((p) => ({ ...p, currentPassword: e.target.value }))
              }
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-muted-foreground">
              Nouveau mot de passe (min. 8 caractères)
            </label>
            <AdminInput
              type="password"
              required
              minLength={8}
              value={pwForm.newPassword}
              onChange={(e) =>
                setPwForm((p) => ({ ...p, newPassword: e.target.value }))
              }
            />
          </div>
          <AdminButton type="submit" variant="danger" disabled={savingPw}>
            {savingPw ? "Mise à jour..." : "Mettre à jour le mot de passe"}
          </AdminButton>
        </form>
      </AdminCard>
    </div>
  );
}
