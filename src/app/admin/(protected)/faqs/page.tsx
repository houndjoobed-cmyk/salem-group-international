import { asc } from "drizzle-orm";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const rows = await db
    .select()
    .from(faqs)
    .orderBy(asc(faqs.sortOrder), asc(faqs.id));

  return (
    <ResourceManager
      kind="faqs"
      title="FAQ — Pourquoi nous choisir ?"
      description="Questions fréquentes affichées dans l'accordéon de la page d'accueil."
      items={rows}
      primaryKey="questionFr"
      secondaryKey="answerFr"
      fields={[
        { name: "question", label: "Question", type: "text", bilingual: true, required: true },
        { name: "answer", label: "Réponse", type: "textarea", bilingual: true, required: true },
        { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
      ]}
    />
  );
}
