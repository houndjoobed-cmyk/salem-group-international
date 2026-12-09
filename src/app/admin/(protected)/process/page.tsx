import { asc } from "drizzle-orm";
import { db } from "@/db";
import { processSteps } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminProcessPage() {
  const rows = await db
    .select()
    .from(processSteps)
    .orderBy(asc(processSteps.sortOrder), asc(processSteps.id));

  return (
    <ResourceManager
      kind="process"
      title="Méthode d'exécution (4 étapes)"
      description="Les 4 étapes numérotées affichées sur la page d'accueil."
      items={rows}
      primaryKey="titleFr"
      secondaryKey="stepNumber"
      fields={[
        { name: "stepNumber", label: "Numéro (ex. 01)", type: "text", required: true },
        { name: "title", label: "Titre de l'étape", type: "text", bilingual: true, required: true },
        { name: "text", label: "Description", type: "textarea", bilingual: true, required: true },
        { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
      ]}
    />
  );
}
