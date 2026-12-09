"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  deleteMessageAction,
  toggleMessageReadAction,
} from "@/app/admin/(protected)/actions";
import { AdminButton, AdminCard } from "./ui";
import { Check, MailOpen, Trash2 } from "lucide-react";

interface MessageItem {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  service: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export function MessagesManager({ items }: { items: MessageItem[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState<MessageItem | null>(items[0] ?? null);

  async function handleToggle(msg: MessageItem) {
    try {
      await toggleMessageReadAction(msg.id, !msg.isRead);
      toast.success(msg.isRead ? "Marqué comme non lu" : "Marqué comme lu");
      if (selected?.id === msg.id) {
        setSelected({ ...msg, isRead: !msg.isRead });
      }
      router.refresh();
    } catch {
      toast.error("Erreur lors de la mise à jour");
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Supprimer ce message définitivement ?")) return;
    try {
      await deleteMessageAction(id);
      toast.success("Message supprimé");
      if (selected?.id === id) setSelected(null);
      router.refresh();
    } catch {
      toast.error("Erreur lors de la suppression");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-black">
          Messages de contact & demandes de devis
        </h1>
        <p className="text-sm text-muted-foreground">
          {items.length} message(s) reçu(s) depuis le site public.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <AdminCard className="lg:col-span-5 divide-y divide-border overflow-hidden">
          {items.length === 0 ? (
            <div className="p-6 text-sm text-muted-foreground">
              Aucun message reçu.
            </div>
          ) : (
            items.map((msg) => (
              <button
                key={msg.id}
                type="button"
                onClick={() => setSelected(msg)}
                className={`w-full p-4 text-left transition-colors cursor-pointer ${
                  selected?.id === msg.id ? "bg-sgi-blue/10" : "hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm truncate">{msg.name}</span>
                  {!msg.isRead && (
                    <span className="rounded-full bg-sgi-red px-2 py-0.5 text-[10px] font-bold text-white">
                      Nouveau
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-sgi-blue mt-0.5 truncate">
                  {msg.subject}
                </div>
                <div className="text-[11px] text-muted-foreground mt-1">
                  {new Date(msg.createdAt).toLocaleString("fr-FR")}
                </div>
              </button>
            ))
          )}
        </AdminCard>

        <AdminCard className="lg:col-span-7 p-6">
          {!selected ? (
            <div className="text-sm text-muted-foreground py-8 text-center">
              Sélectionnez un message pour afficher les détails.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                <div>
                  <h2 className="font-display text-xl font-black">
                    {selected.subject}
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    De <strong>{selected.name}</strong> ({selected.email})
                    {selected.phone ? ` • ${selected.phone}` : ""}
                  </p>
                  {selected.service && (
                    <span className="mt-2 inline-block rounded-full bg-sgi-blue/10 px-3 py-0.5 text-xs font-bold text-sgi-blue">
                      Métier : {selected.service}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <AdminButton
                    size="sm"
                    variant="outline"
                    onClick={() => handleToggle(selected)}
                  >
                    {selected.isRead ? (
                      <>
                        <MailOpen className="h-3.5 w-3.5" />
                        <span>Marquer non lu</span>
                      </>
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Marquer lu</span>
                      </>
                    )}
                  </AdminButton>
                  <AdminButton
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(selected.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </AdminButton>
                </div>
              </div>

              <div className="rounded-xl bg-muted/40 p-4 text-sm leading-relaxed whitespace-pre-line">
                {selected.message}
              </div>
            </div>
          )}
        </AdminCard>
      </div>
    </div>
  );
}
