import { asc } from "drizzle-orm";
import { db } from "@/db";
import { teamMembers } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminTeamPage() {
  const rows = await db
    .select()
    .from(teamMembers)
    .orderBy(asc(teamMembers.sortOrder), asc(teamMembers.id));

  return (
    <ResourceManager
      kind="team"
      title="Équipe & Encadrement"
      description="Directeurs, conducteurs de travaux, chefs de chantier, brigade topo et ingénieur HSE."
      items={rows}
      primaryKey="name"
      secondaryKey="roleFr"
      imageKey="photoUrl"
      fields={[
        { name: "name", label: "Nom & Prénom(s)", type: "text", required: true },
        { name: "role", label: "Fonction", type: "text", bilingual: true, required: true },
        { name: "qualification", label: "Profil / Diplôme", type: "text", bilingual: true },
        { name: "yearsExperience", label: "Années d'expérience", type: "number", defaultValue: 5 },
        { name: "photoUrl", label: "Photo", type: "image" },
        { name: "sortOrder", label: "Ordre d'affichage", type: "number", defaultValue: 0 },
      ]}
    />
  );
}
