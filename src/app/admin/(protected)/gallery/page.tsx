import { asc } from "drizzle-orm";
import { db } from "@/db";
import { galleryItems } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const rows = await db
    .select()
    .from(galleryItems)
    .orderBy(asc(galleryItems.sortOrder), asc(galleryItems.id));

  return (
    <ResourceManager
      kind="gallery"
      title="Galerie des chantiers"
      description="Photos affichées dans la galerie publique filtrable par catégorie."
      items={rows}
      primaryKey="captionFr"
      secondaryKey="category"
      imageKey="imageUrl"
      fields={[
        { name: "imageUrl", label: "Photo du chantier", type: "image", required: true },
        { name: "caption", label: "Légende", type: "text", bilingual: true, required: true },
        {
          name: "category",
          label: "Catégorie",
          type: "select",
          defaultValue: "voirie",
          options: [
            { value: "assainissement", label: "Assainissement" },
            { value: "voirie", label: "Voirie & Pavage" },
            { value: "prefabrication", label: "Préfabrication" },
            { value: "extrusion", label: "Extrusion béton" },
            { value: "talus", label: "Protection de talus" },
          ],
        },
        { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
      ]}
    />
  );
}
