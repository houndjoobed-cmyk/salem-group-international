import { asc } from "drizzle-orm";
import { db } from "@/db";
import { services } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const rows = await db
    .select()
    .from(services)
    .orderBy(asc(services.sortOrder), asc(services.id));

  return (
    <ResourceManager
      kind="services"
      title="Métiers & Services"
      description="Gérez les 6 domaines d'expertise BTP de SALEM GROUP INTERNATIONAL."
      items={rows}
      primaryKey="titleFr"
      secondaryKey="categoryFr"
      imageKey="imageUrl"
      fields={[
        { name: "slug", label: "Slug URL (ex. extrusion-beton)", type: "text", required: true },
        { name: "title", label: "Titre du métier", type: "text", bilingual: true, required: true },
        { name: "category", label: "Catégorie (badge)", type: "text", bilingual: true },
        { name: "excerpt", label: "Résumé court", type: "textarea", bilingual: true, required: true },
        { name: "content", label: "Description détaillée", type: "textarea", bilingual: true, required: true },
        { name: "imageUrl", label: "Image d'illustration", type: "image" },
        { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
        { name: "published", label: "Publié sur le site", type: "boolean", defaultValue: true },
      ]}
    />
  );
}
