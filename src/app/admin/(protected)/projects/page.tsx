import { asc } from "drizzle-orm";
import { db } from "@/db";
import { projectImages, projects } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";
import { ProjectImagesPanel } from "@/components/admin/project-images-panel";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const [rows, imgs] = await Promise.all([
    db.select().from(projects).orderBy(asc(projects.sortOrder), asc(projects.id)),
    db.select().from(projectImages).orderBy(asc(projectImages.id)),
  ]);

  return (
    <div className="space-y-8">
      <ResourceManager
        kind="projects"
        title="Projets & Références"
        description="Gérez les marchés exécutés, montants FCFA, donneurs d'ordre et photos."
        items={rows}
        primaryKey="titleFr"
        secondaryKey="client"
        imageKey="coverUrl"
        fields={[
          { name: "slug", label: "Slug URL", type: "text", required: true },
          { name: "title", label: "Intitulé du marché", type: "text", bilingual: true, required: true },
          { name: "client", label: "Donneur d'ordre", type: "text", required: true },
          { name: "period", label: "Période (ex. 2021 – en cours)", type: "text", required: true },
          { name: "amountFcfa", label: "Montant (FCFA)", type: "number", defaultValue: 0 },
          { name: "location", label: "Localisation", type: "text", defaultValue: "Bénin" },
          { name: "funder", label: "Financement / Maître d'ouvrage", type: "text" },
          { name: "description", label: "Description des travaux", type: "textarea", bilingual: true, required: true },
          { name: "coverUrl", label: "Image principale", type: "image" },
          { name: "featured", label: "Mettre en avant sur l'accueil", type: "boolean", defaultValue: false },
          { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
          { name: "published", label: "Publié sur le site", type: "boolean", defaultValue: true },
        ]}
      />

      <ProjectImagesPanel projects={rows} images={imgs} />
    </div>
  );
}
