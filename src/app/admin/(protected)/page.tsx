import Link from "next/link";
import { asc, count, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  contactMessages,
  galleryItems,
  newsletterSubscribers,
  posts,
  projects,
  services,
} from "@/db/schema";
import { getAnalyticsOverview } from "@/lib/data/analytics";
import { AdminCard } from "@/components/admin/ui";
import {
  DevicePieChart,
  NavigationJourneysTable,
  ProjectsValueBarChart,
  TopPagesBarChart,
  TrafficAreaChart,
} from "@/components/admin/analytics-charts";
import {
  Users,
  Eye,
  Activity,
  Mail,
  Briefcase,
  FolderKanban,
  Images,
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
    projectRows,
    analytics,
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
    db
      .select({
        client: projects.client,
        amountFcfa: projects.amountFcfa,
      })
      .from(projects)
      .orderBy(asc(projects.sortOrder), asc(projects.id)),
    getAnalyticsOverview(14),
  ]);

  const trafficKpis = [
    {
      label: "Visiteurs uniques",
      value: analytics.uniqueVisitorsTotal,
      sub: `${analytics.uniqueVisitorsToday} aujourd'hui • ${analytics.uniqueVisitorsPeriod} sur 14 j`,
      icon: Users,
      accent: "text-sgi-blue bg-sgi-blue/10",
    },
    {
      label: "Pages vues",
      value: analytics.pageViewsTotal,
      sub: `${analytics.pageViewsToday} aujourd'hui • ${analytics.avgPagesPerSession} pages/session`,
      icon: Eye,
      accent: "text-sgi-blue bg-sgi-blue/10",
    },
    {
      label: "En ligne (5 min)",
      value: analytics.activeNow,
      sub: `Durée moy. : ${analytics.avgDurationSec}s / page`,
      icon: Activity,
      accent: "text-emerald-600 bg-emerald-500/10",
    },
    {
      label: "Messages non lus",
      value: Number(unreadCount[0]?.v ?? 0),
      sub: `${Number(subCount[0]?.v ?? 0)} abonnés newsletter`,
      icon: Mail,
      accent: "text-sgi-red bg-sgi-red/10",
    },
  ];

  const contentCounts = [
    {
      label: "Métiers",
      value: Number(svcCount[0]?.v ?? 0),
      href: "/admin/services",
      icon: Briefcase,
    },
    {
      label: "Projets",
      value: Number(projCount[0]?.v ?? 0),
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Galerie",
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
      label: "Newsletter",
      value: Number(subCount[0]?.v ?? 0),
      href: "/admin/newsletter",
      icon: Send,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-black">
            Tableau de bord
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Suivi du trafic, navigation des visiteurs et statistiques SALEM GROUP
            INTERNATIONAL.
          </p>
        </div>
        <Link
          href="/admin/analytics"
          className="inline-flex items-center gap-2 bg-sgi-blue px-4 py-2 text-xs font-bold text-white hover:bg-sgi-blue-deep transition-colors self-start sm:self-auto"
        >
          <Activity className="h-4 w-4" />
          <span>Analyse détaillée du trafic</span>
        </Link>
      </div>

      {/* 4 Traffic & Activity KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {trafficKpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <AdminCard key={kpi.label} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    {kpi.label}
                  </div>
                  <div className="font-display text-3xl font-black mt-1">
                    {kpi.value}
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-1.5">
                    {kpi.sub}
                  </div>
                </div>
                <div
                  className={`h-10 w-10 flex items-center justify-center shrink-0 ${kpi.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </AdminCard>
          );
        })}
      </div>

      {/* Compact Content Inventory Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {contentCounts.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.href} href={c.href}>
              <AdminCard className="px-4 py-3 hover:border-sgi-blue transition-colors flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="font-display text-lg font-black">
                    {c.value}
                  </div>
                </div>
                <Icon className="h-4 w-4 text-sgi-blue" />
              </AdminCard>
            </Link>
          );
        })}
      </div>

      {/* Charts Row 1: Traffic Area Chart + Device/Locale Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <TrafficAreaChart data={analytics.dailySeries} />
        </div>
        <div className="lg:col-span-4">
          <DevicePieChart
            devices={analytics.devices}
            locales={analytics.locales}
          />
        </div>
      </div>

      {/* Charts Row 2: Top Pages Bar Chart + Projects Value Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopPagesBarChart pages={analytics.topPages} />
        <ProjectsValueBarChart projects={projectRows} />
      </div>

      {/* Bottom Row: Recent Navigation Journeys + Recent Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <AdminCard className="lg:col-span-7 p-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-display text-lg font-black">
                Parcours de navigation récents
              </h2>
              <p className="text-xs text-muted-foreground">
                Pages visitées étape par étape par chaque visiteur
              </p>
            </div>
            <Link
              href="/admin/analytics"
              className="inline-flex items-center gap-1 text-xs font-bold text-sgi-blue hover:underline shrink-0"
            >
              <span>Tout voir</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <NavigationJourneysTable
            journeys={analytics.recentJourneys.slice(0, 5)}
          />
        </AdminCard>

        <AdminCard className="lg:col-span-5 p-6">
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
            <p className="text-sm text-muted-foreground py-6 text-center">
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
                        <span className="bg-sgi-red px-2 py-0.5 text-[10px] font-bold text-white">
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
    </div>
  );
}
