import { asc } from "drizzle-orm";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const rows = await db
    .select()
    .from(testimonials)
    .orderBy(asc(testimonials.sortOrder), asc(testimonials.id));

  return (
    <ResourceManager
      kind="testimonials"
      title="Attestations de bonne exécution"
      description="Certificats et témoignages officiels des grands donneurs d'ordre."
      items={rows}
      primaryKey="author"
      secondaryKey="organization"
      fields={[
        { name: "author", label: "Titre / Auteur (ex. Attestation n° 1)", type: "text", required: true },
        { name: "organization", label: "Organisation / Projet", type: "text", required: true },
        { name: "quote", label: "Texte de l'attestation", type: "textarea", bilingual: true, required: true },
        { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
      ]}
    />
  );
}
