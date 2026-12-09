"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { clearAnalyticsAction } from "@/app/admin/(protected)/actions";
import { AdminButton } from "./ui";

export function ClearAnalyticsButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClear() {
    if (
      !window.confirm(
        "Effacer tout l'historique des visites et parcours enregistrés ?"
      )
    ) {
      return;
    }
    setLoading(true);
    try {
      await clearAnalyticsAction();
      toast.success("Historique analytique effacé");
      router.refresh();
    } catch {
      toast.error("Erreur lors de la suppression");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminButton
      type="button"
      size="sm"
      variant="danger"
      onClick={handleClear}
      disabled={loading}
      className="rounded-none"
    >
      <Trash2 className="h-3.5 w-3.5" />
      <span>{loading ? "Suppression..." : "Effacer l'historique"}</span>
    </AdminButton>
  );
}
