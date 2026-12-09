import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { SettingsEditor } from "@/components/admin/settings-editor";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const rows = await db.select().from(siteSettings).limit(1);
  if (!rows[0]) {
    return <p className="text-sm">Aucun réglage trouvé en base.</p>;
  }
  return <SettingsEditor settings={rows[0]} />;
}
