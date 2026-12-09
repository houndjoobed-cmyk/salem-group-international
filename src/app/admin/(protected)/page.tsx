import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  contactMessages,
  galleryItems,
  newsletterSubscribers,
  posts,
  projects,
  services,
} from "@/db/schema";
import { AdminCard } from "@/components/admin/ui";
import {
  Briefcase,
  FolderKanban,
  Images,
  Mail,
  Newspaper,
  Send,
  ArrowRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [
    svcCount,
    projCount,
    galCount,
    postCount,
    unreadCount,
    subCount,
    recentMessages,
  ] = await Promise.all([
    db.select({ v: count() }).from(services),
    db.select({ v: count() }).from(projects),
    db.select({ v: count() }).from(galleryItems),
    db.select({ v: count() }).from(posts),
    db
      .select({ v: count() })
      .from(contactMessages)
      .where(eq(contactMessages.isRead, false)),
    db.select({ v: count() }).from(newsletterSubscribers),
    db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt))
      .limit(5),
  ]);

  const metrics = [
    {
      label: "Métiers / Services",
      value: Number(svcCount[0]?.v ?? 0),
      href: "/admin/services",
      icon: Briefcase,
    },
    {
      label: "Projets / Références",
      value: Number(projCount[0]?.v ?? 0),
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Photos Galerie",
      value: Number(galCount[0]?.v ?? 0),
      href: "/admin/gallery",
      icon: Images,
    },
    {
      label: "Actualités",
      value: Number(postCount[0]?.v ?? 0),
      href: "/admin/posts",
      icon: Newspaper,
    },
    {
      label: "Messages non lus",
      value: Number(unreadCount[0]?.v ?? 0),
      href: "/admin/messages",
      icon: Mail,
    },
    {
      label: "Abonnés Newsletter",
      value: Number(subCount[0]?.v ?? 0),
      href: "/admin/newsletter",
      icon: Send,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-black">
          Tableau de bord
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Vue d&apos;ensemble du site vitrine SALEM GROUP INTERNATIONAL.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <Link key={m.href} href={m.href}>
              <AdminCard className="p-5 hover:border-sgi-blue transition-colors flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {m.label}
                  </div>
                  <div className="font-display text-3xl font-black mt-1">
                    {m.value}
                  </div>
                </div>
                <div className="h-11 w-11 rounded-xl bg-sgi-blue/10 text-sgi-blue flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
              </AdminCard>
            </Link>
          );
        })}
      </div>

      <AdminCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-black">
            5 derniers messages reçus
          </h2>
          <Link
            href="/admin/messages"
            className="inline-flex items-center gap-1 text-xs font-bold text-sgi-blue hover:underline"
          >
            <span>Tout voir</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4">
            Aucun message reçu pour le moment.
          </p>
        ) : (
          <div className="divide-y divide-border">
            {recentMessages.map((msg) => (
              <div
                key={msg.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{msg.name}</span>
                    {!msg.isRead && (
                      <span className="rounded-full bg-sgi-red px-2 py-0.5 text-[10px] font-bold text-white">
                        Nouveau
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {msg.subject} — {msg.email}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {msg.createdAt.toLocaleDateString("fr-FR")}
                </div>
              </div>
            ))}
          </div>
        )}
      </AdminCard>
    </div>
  );
}
