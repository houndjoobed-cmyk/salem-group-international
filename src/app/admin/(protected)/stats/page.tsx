import { asc } from "drizzle-orm";
import { db } from "@/db";
import { stats } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminStatsPage() {
  const rows = await db
    .select()
    .from(stats)
    .orderBy(asc(stats.sortOrder), asc(stats.id));

  return (
    <ResourceManager
      kind="stats"
      title="Chiffres clés"
      description="Indicateurs affichés sur la page d'accueil et la page À propos."
      items={rows}
      primaryKey="labelFr"
      secondaryKey="value"
      fields={[
        { name: "value", label: "Valeur (ex. 18, 1.76)", type: "text", required: true },
        { name: "suffix", label: "Suffixe (ex. ans, Md)", type: "text" },
        { name: "label", label: "Libellé", type: "text", bilingual: true, required: true },
        { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
      ]}
    />
  );
}
