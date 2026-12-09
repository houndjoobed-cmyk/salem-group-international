import Link from "next/link";
import { getAnalyticsOverview } from "@/lib/data/analytics";
import { AdminCard } from "@/components/admin/ui";
import {
  DevicePieChart,
  NavigationJourneysTable,
  TopPagesBarChart,
  TrafficAreaChart,
} from "@/components/admin/analytics-charts";
import { ClearAnalyticsButton } from "@/components/admin/clear-analytics-button";
import { Users, Eye, Activity, Clock, Globe, Compass } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  const { days: daysParam } = await searchParams;
  const daysNum = Number(daysParam ?? "14");
  const overview = await getAnalyticsOverview(daysNum);

  const periods = [7, 14, 30, 90];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-black">
            Statistiques & Suivi de navigation
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Analyse des visiteurs, temps de consultation et parcours complets sur
            le site public.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {periods.map((p) => (
            <Link
              key={p}
              href={`/admin/analytics?days=${p}`}
              className={`border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                overview.days === p
                  ? "border-sgi-blue bg-sgi-blue text-white"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              {p} jours
            </Link>
          ))}
          <ClearAnalyticsButton />
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminCard className="p-5">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-muted-foreground">
            <span>Visiteurs uniques ({overview.days}j)</span>
            <Users className="h-4 w-4 text-sgi-blue" />
          </div>
          <div className="font-display text-3xl font-black mt-2">
            {overview.uniqueVisitorsPeriod}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Total historique : {overview.uniqueVisitorsTotal} • Aujourd&apos;hui :{" "}
            {overview.uniqueVisitorsToday}
          </div>
        </AdminCard>

        <AdminCard className="p-5">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-muted-foreground">
            <span>Pages vues ({overview.days}j)</span>
            <Eye className="h-4 w-4 text-sgi-blue" />
          </div>
          <div className="font-display text-3xl font-black mt-2">
            {overview.pageViewsPeriod}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Total historique : {overview.pageViewsTotal} • Aujourd&apos;hui :{" "}
            {overview.pageViewsToday}
          </div>
        </AdminCard>

        <AdminCard className="p-5">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-muted-foreground">
            <span>Visiteurs actifs (5 min)</span>
            <Activity className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="font-display text-3xl font-black mt-2">
            {overview.activeNow}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Moyenne : {overview.avgPagesPerSession} pages / session
          </div>
        </AdminCard>

        <AdminCard className="p-5">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-muted-foreground">
            <span>Temps moyen par page</span>
            <Clock className="h-4 w-4 text-sgi-red" />
          </div>
          <div className="font-display text-3xl font-black mt-2">
            {overview.avgDurationSec}s
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Mesuré jusqu&apos;à la sortie ou changement de page
          </div>
        </AdminCard>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <TrafficAreaChart data={overview.dailySeries} />
        </div>
        <div className="lg:col-span-4">
          <DevicePieChart
            devices={overview.devices}
            locales={overview.locales}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6">
          <TopPagesBarChart pages={overview.topPages} />
        </div>

        {/* Browsers + Referrers */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <AdminCard className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Compass className="h-4 w-4 text-sgi-blue" />
              <h2 className="font-display text-base font-black">Navigateurs</h2>
            </div>
            {overview.browsers.length === 0 ? (
              <p className="text-xs text-muted-foreground">Aucune donnée.</p>
            ) : (
              <div className="space-y-2.5">
                {overview.browsers.map((b) => (
                  <div
                    key={b.name}
                    className="flex items-center justify-between text-xs border-b border-border pb-2"
                  >
                    <span className="font-semibold">{b.name}</span>
                    <span className="font-bold text-sgi-blue">{b.value}</span>
                  </div>
                ))}
              </div>
            )}
          </AdminCard>

          <AdminCard className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="h-4 w-4 text-sgi-red" />
              <h2 className="font-display text-base font-black">
                Sources de trafic
              </h2>
            </div>
            {overview.referrers.length === 0 ? (
              <p className="text-xs text-muted-foreground">Aucune donnée.</p>
            ) : (
              <div className="space-y-2.5">
                {overview.referrers.map((r) => (
                  <div
                    key={r.name}
                    className="flex items-center justify-between text-xs border-b border-border pb-2 gap-2"
                  >
                    <span className="font-semibold truncate">{r.name}</span>
                    <span className="font-bold text-sgi-red shrink-0">
                      {r.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </AdminCard>
        </div>
      </div>

      {/* Detailed Navigation Journeys */}
      <AdminCard className="p-6">
        <div className="mb-3">
          <h2 className="font-display text-lg font-black">
            15 derniers parcours de navigation complets
          </h2>
          <p className="text-xs text-muted-foreground">
            Cheminement chronologique de chaque visiteur sur les pages du site
          </p>
        </div>
        <NavigationJourneysTable journeys={overview.recentJourneys} />
      </AdminCard>

      {/* Raw Real-time Page Views Log */}
      <AdminCard className="overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="font-display text-lg font-black">
            25 dernières pages vues en temps réel
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3">Date & Heure</th>
                <th className="px-4 py-3">Page</th>
                <th className="px-4 py-3">Langue</th>
                <th className="px-4 py-3">Appareil</th>
                <th className="px-4 py-3">Navigateur</th>
                <th className="px-4 py-3 text-right">Durée</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {overview.recentViews.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-muted-foreground"
                  >
                    Aucune visite enregistrée pour le moment.
                  </td>
                </tr>
              ) : (
                overview.recentViews.map((v) => (
                  <tr key={v.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {new Date(v.createdAt).toLocaleString("fr-FR")}
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold">
                      {v.path}
                    </td>
                    <td className="px-4 py-3 uppercase font-bold">
                      {v.locale}
                    </td>
                    <td className="px-4 py-3 capitalize">{v.deviceType}</td>
                    <td className="px-4 py-3">{v.browser}</td>
                    <td className="px-4 py-3 text-right font-semibold">
                      {v.durationSec}s
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </AdminCard>
    </div>
  );
}
