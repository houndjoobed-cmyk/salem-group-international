import { redirect } from "next/navigation";
import { eq, count } from "drizzle-orm";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const unreadRows = await db
    .select({ value: count() })
    .from(contactMessages)
    .where(eq(contactMessages.isRead, false));
  const unreadCount = Number(unreadRows[0]?.value ?? 0);

  return (
    <AdminShell userEmail={session.email} unreadCount={unreadCount}>
      {children}
    </AdminShell>
  );
}
