import { asc } from "drizzle-orm";
import { db } from "@/db";
import { partners } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminPartnersPage() {
  const rows = await db
    .select()
    .from(partners)
    .orderBy(asc(partners.sortOrder), asc(partners.id));

  return (
    <ResourceManager
      kind="partners"
      title="Partenaires & Maîtres d'ouvrage"
      description="Entreprises générales et bailleurs de fonds ayant fait confiance à SGI."
      items={rows}
      primaryKey="name"
      secondaryKey="subtitleFr"
      fields={[
        { name: "name", label: "Nom du partenaire", type: "text", required: true },
        {
          name: "type",
          label: "Catégorie",
          type: "select",
          defaultValue: "entreprise",
          options: [
            { value: "entreprise", label: "Entreprise générale" },
            { value: "bailleur", label: "Maître d'ouvrage / Bailleur" },
          ],
        },
        { name: "subtitle", label: "Sous-titre / Montant cumulé", type: "text", bilingual: true },
        { name: "url", label: "Site web (optionnel)", type: "text" },
        { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
      ]}
    />
  );
}
