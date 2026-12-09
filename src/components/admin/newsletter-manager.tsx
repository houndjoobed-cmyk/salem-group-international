"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteSubscriberAction } from "@/app/admin/(protected)/actions";
import { AdminButton, AdminCard } from "./ui";
import { Download, Trash2 } from "lucide-react";

interface SubscriberItem {
  id: number;
  email: string;
  createdAt: string;
}

export function NewsletterManager({ items }: { items: SubscriberItem[] }) {
  const router = useRouter();

  async function handleDelete(id: number) {
    if (!window.confirm("Retirer cet abonné ?")) return;
    try {
      await deleteSubscriberAction(id);
      toast.success("Abonné supprimé");
      router.refresh();
    } catch {
      toast.error("Erreur lors de la suppression");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-black">
            Abonnés à la Newsletter
          </h1>
          <p className="text-sm text-muted-foreground">
            {items.length} adresse(s) e-mail enregistrée(s).
          </p>
        </div>

        <a
          href="/api/admin/newsletter.csv"
          className="inline-flex items-center gap-2 rounded-xl bg-sgi-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-sgi-blue-deep transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>Exporter en CSV</span>
        </a>
      </div>

      <AdminCard className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3">Adresse e-mail</th>
              <th className="px-4 py-3">Date d&apos;inscription</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  Aucun abonné pour le moment.
                </td>
              </tr>
            ) : (
              items.map((sub) => (
                <tr key={sub.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-semibold">{sub.email}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {new Date(sub.createdAt).toLocaleString("fr-FR")}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <AdminButton
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(sub.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </AdminButton>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </AdminCard>
    </div>
  );
}
