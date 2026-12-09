import { asc } from "drizzle-orm";
import { db } from "@/db";
import { pageSections } from "@/db/schema";
import { SectionsEditor } from "@/components/admin/sections-editor";

export const dynamic = "force-dynamic";

export default async function AdminSectionsPage() {
  const rows = await db
    .select()
    .from(pageSections)
    .orderBy(asc(pageSections.id));

  return <SectionsEditor sections={rows} />;
}
