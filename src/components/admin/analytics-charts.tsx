"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type {
  BreakdownItem,
  DailyPoint,
  TopPageItem,
  UserJourney,
} from "@/lib/data/analytics";
import { AdminCard } from "./ui";
import { Monitor, Smartphone, Tablet, ArrowRight, Clock } from "lucide-react";

const PIE_COLORS = ["#03469C", "#D00405", "#0077F6", "#071A3D"];

function formatDuration(sec: number): string {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

export function TrafficAreaChart({ data }: { data: DailyPoint[] }) {
  return (
    <AdminCard className="p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <h2 className="font-display text-lg font-black">
            Évolution du trafic
          </h2>
          <p className="text-xs text-muted-foreground">
            Pages vues et visiteurs uniques par jour
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#03469C]" />
            Pages vues
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#D00405]" />
            Visiteurs uniques
          </span>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id="sgiViewsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#03469C" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#03469C" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="sgiVisitorsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D00405" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#D00405" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "0px",
                borderColor: "#e4e9f2",
                fontSize: "12px",
              }}
            />
            <Area
              type="monotone"
              dataKey="views"
              name="Pages vues"
              stroke="#03469C"
              strokeWidth={2.5}
              fill="url(#sgiViewsGrad)"
            />
            <Area
              type="monotone"
              dataKey="visitors"
              name="Visiteurs uniques"
              stroke="#D00405"
              strokeWidth={2.5}
              fill="url(#sgiVisitorsGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </AdminCard>
  );
}

export function DevicePieChart({
  devices,
  locales,
}: {
  devices: BreakdownItem[];
  locales: BreakdownItem[];
}) {
  const totalDevices = devices.reduce((acc, d) => acc + d.value, 0);
  const totalLocales = locales.reduce((acc, l) => acc + l.value, 0);

  return (
    <AdminCard className="p-6 flex flex-col justify-between h-full">
      <div>
        <h2 className="font-display text-lg font-black">Appareils & Langues</h2>
        <p className="text-xs text-muted-foreground">
          Répartition des sessions enregistrées
        </p>
      </div>

      {totalDevices === 0 ? (
        <div className="py-16 text-center text-xs text-muted-foreground">
          En attente des premières visites sur le site public.
        </div>
      ) : (
        <div className="h-48 w-full my-2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={devices}
                dataKey="value"
                nameKey="name"
                innerRadius={46}
                outerRadius={72}
                paddingAngle={2}
              >
                {devices.map((_, idx) => (
                  <Cell
                    key={idx}
                    fill={PIE_COLORS[idx % PIE_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "0px",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="space-y-3 pt-2 border-t border-border">
        <div className="space-y-1.5">
          {devices.map((d, idx) => (
            <div
              key={d.name}
              className="flex items-center justify-between text-xs"
            >
              <span className="inline-flex items-center gap-2 font-semibold">
                <span
                  className="h-2.5 w-2.5"
                  style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                />
                {d.name}
              </span>
              <span className="font-bold">
                {d.value}{" "}
                <span className="text-muted-foreground font-normal">
                  ({totalDevices > 0 ? Math.round((d.value / totalDevices) * 100) : 0}%)
                </span>
              </span>
            </div>
          ))}
        </div>

        {totalLocales > 0 && (
          <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
            <span className="font-semibold text-muted-foreground">Langues :</span>
            <div className="flex items-center gap-3 font-bold">
              {locales.map((l) => (
                <span key={l.name}>
                  {l.name} {Math.round((l.value / totalLocales) * 100)}%
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminCard>
  );
}

export function TopPagesBarChart({ pages }: { pages: TopPageItem[] }) {
  const chartData = pages.map((p) => ({
    ...p,
    shortPath: p.path.length > 26 ? `${p.path.slice(0, 24)}…` : p.path,
  }));

  return (
    <AdminCard className="p-6">
      <div className="mb-4">
        <h2 className="font-display text-lg font-black">
          Pages les plus consultées
        </h2>
        <p className="text-xs text-muted-foreground">
          Nombre de vues par URL sur la période
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="py-16 text-center text-xs text-muted-foreground">
          Aucune page vue enregistrée pour cette période.
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 10, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
              <XAxis
                type="number"
                allowDecimals={false}
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="shortPath"
                width={150}
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "0px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="views" name="Vues" fill="#03469C" barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </AdminCard>
  );
}

export function ProjectsValueBarChart({
  projects,
}: {
  projects: Array<{ client: string; amountFcfa: number }>;
}) {
  const data = projects.map((p) => ({
    client: p.client,
    millions: Math.round(p.amountFcfa / 1_000_000),
  }));

  return (
    <AdminCard className="p-6">
      <div className="mb-4">
        <h2 className="font-display text-lg font-black">
          Grands marchés SGI (Millions FCFA)
        </h2>
        <p className="text-xs text-muted-foreground">
          Montants des références publiées par donneur d&apos;ordre
        </p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 12, left: -10, bottom: 8 }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis
              dataKey="client"
              tick={{ fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(value) => [`${value} M FCFA`, "Montant"]}
              contentStyle={{
                borderRadius: "0px",
                fontSize: "12px",
              }}
            />
            <Bar
              dataKey="millions"
              name="Montant (M FCFA)"
              fill="#D00405"
              barSize={26}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </AdminCard>
  );
}

export function NavigationJourneysTable({
  journeys,
  emptyLabel = "Aucun parcours enregistré pour le moment.",
}: {
  journeys: UserJourney[];
  emptyLabel?: string;
}) {
  return (
    <div className="divide-y divide-border">
      {journeys.length === 0 ? (
        <p className="text-sm text-muted-foreground py-6 text-center">
          {emptyLabel}
        </p>
      ) : (
        journeys.map((j) => {
          const DeviceIcon =
            j.deviceType === "mobile"
              ? Smartphone
              : j.deviceType === "tablet"
              ? Tablet
              : Monitor;

          return (
            <div key={j.sessionId} className="py-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 font-bold text-sgi-blue">
                    <DeviceIcon className="h-3.5 w-3.5" />
                    <span className="capitalize">{j.deviceType}</span>
                  </span>
                  <span className="text-muted-foreground">• {j.browser}</span>
                  <span className="bg-muted px-2 py-0.5 text-[10px] font-bold uppercase">
                    {j.locale}
                  </span>
                  <span className="text-muted-foreground">
                    Source : <strong>{j.referrer}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                    <Clock className="h-3.5 w-3.5 text-sgi-red" />
                    {formatDuration(j.totalDurationSec)}
                  </span>
                  <span>
                    {new Date(j.startedAt).toLocaleString("fr-FR", {
                      day: "2-digit",
                      month: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>

              {/* Step-by-step breadcrumb trail */}
              <div className="flex flex-wrap items-center gap-1.5">
                {j.steps.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 border border-border bg-muted/50 px-2.5 py-1 text-xs font-medium">
                      <span className="font-mono text-[11px] font-bold">
                        {step.path}
                      </span>
                      {step.durationSec > 0 && (
                        <span className="text-[10px] text-muted-foreground">
                          ({formatDuration(step.durationSec)})
                        </span>
                      )}
                    </span>
                    {idx < j.steps.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-sgi-red shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
