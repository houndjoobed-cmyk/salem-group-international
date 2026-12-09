import { asc } from "drizzle-orm";
import { db } from "@/db";
import { timelineEvents } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminTimelinePage() {
  const rows = await db
    .select()
    .from(timelineEvents)
    .orderBy(asc(timelineEvents.sortOrder), asc(timelineEvents.id));

  return (
    <ResourceManager
      kind="timeline"
      title="Historique (2008 – 2026)"
      description="Étapes clés du parcours de SALEM GROUP INTERNATIONAL affichées sur la page À propos."
      items={rows}
      primaryKey="year"
      secondaryKey="textFr"
      fields={[
        { name: "year", label: "Année / Période", type: "text", required: true },
        { name: "text", label: "Événement clé", type: "textarea", bilingual: true, required: true },
        { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
      ]}
    />
  );
}
