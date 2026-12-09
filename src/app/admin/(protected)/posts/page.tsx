import { desc } from "drizzle-orm";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { ResourceManager } from "@/components/admin/resource-manager";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const rows = await db
    .select()
    .from(posts)
    .orderBy(desc(posts.publishedAt), desc(posts.id));

  return (
    <ResourceManager
      kind="posts"
      title="Actualités & Articles"
      description="Publiez les actualités chantiers, équipements et innovations de SGI."
      items={rows.map((r) => ({ ...r, publishedAt: r.publishedAt.toISOString() }))}
      primaryKey="titleFr"
      secondaryKey="slug"
      imageKey="coverUrl"
      fields={[
        { name: "slug", label: "Slug URL", type: "text", required: true },
        { name: "title", label: "Titre de l'article", type: "text", bilingual: true, required: true },
        { name: "excerpt", label: "Résumé court", type: "textarea", bilingual: true, required: true },
        { name: "content", label: "Contenu complet", type: "textarea", bilingual: true, required: true },
        { name: "coverUrl", label: "Image de couverture", type: "image" },
        { name: "published", label: "Publié sur le site", type: "boolean", defaultValue: true },
      ]}
    />
  );
}
