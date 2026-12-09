import { desc, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { pageViews } from "@/db/schema";

export interface DailyPoint {
  date: string;
  label: string;
  views: number;
  visitors: number;
}

export interface TopPageItem {
  path: string;
  views: number;
  uniqueVisitors: number;
  avgDurationSec: number;
}

export interface BreakdownItem {
  name: string;
  value: number;
}

export interface JourneyStep {
  path: string;
  durationSec: number;
  at: string;
}

export interface UserJourney {
  sessionId: string;
  visitorId: string;
  deviceType: string;
  browser: string;
  locale: string;
  referrer: string;
  startedAt: string;
  totalDurationSec: number;
  steps: JourneyStep[];
}

export interface RecentViewItem {
  id: number;
  path: string;
  locale: string;
  deviceType: string;
  browser: string;
  durationSec: number;
  createdAt: string;
}

export interface AnalyticsOverview {
  days: number;
  uniqueVisitorsTotal: number;
  uniqueVisitorsPeriod: number;
  uniqueVisitorsToday: number;
  activeNow: number;
  pageViewsTotal: number;
  pageViewsPeriod: number;
  pageViewsToday: number;
  avgDurationSec: number;
  avgPagesPerSession: number;
  dailySeries: DailyPoint[];
  topPages: TopPageItem[];
  devices: BreakdownItem[];
  locales: BreakdownItem[];
  browsers: BreakdownItem[];
  referrers: BreakdownItem[];
  recentJourneys: UserJourney[];
  recentViews: RecentViewItem[];
}

function formatDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function formatDayLabel(date: Date): string {
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
  });
}

export async function getAnalyticsOverview(
  daysInput = 14
): Promise<AnalyticsOverview> {
  const days = [7, 14, 30, 90].includes(daysInput) ? daysInput : 14;
  const now = new Date();
  const periodStart = new Date(now);
  periodStart.setUTCHours(0, 0, 0, 0);
  periodStart.setUTCDate(periodStart.getUTCDate() - (days - 1));

  const todayStart = new Date(now);
  todayStart.setUTCHours(0, 0, 0, 0);

  const activeThreshold = new Date(now.getTime() - 5 * 60 * 1000);

  const [totalsRow] = await db
    .select({
      totalViews: sql<number>`count(*)::int`,
      totalVisitors: sql<number>`count(distinct ${pageViews.visitorId})::int`,
    })
    .from(pageViews);

  const [activeRow] = await db
    .select({
      activeNow: sql<number>`count(distinct ${pageViews.visitorId})::int`,
    })
    .from(pageViews)
    .where(gte(pageViews.createdAt, activeThreshold));

  const periodRows = await db
    .select()
    .from(pageViews)
    .where(gte(pageViews.createdAt, periodStart))
    .orderBy(desc(pageViews.createdAt));

  // Build day map for the full range
  const dayMap = new Map<
    string,
    { label: string; views: number; visitors: Set<string> }
  >();
  for (let i = 0; i < days; i++) {
    const d = new Date(periodStart);
    d.setUTCDate(periodStart.getUTCDate() + i);
    dayMap.set(formatDayKey(d), {
      label: formatDayLabel(d),
      views: 0,
      visitors: new Set<string>(),
    });
  }

  const periodVisitors = new Set<string>();
  const todayVisitors = new Set<string>();
  const sessionMap = new Map<
    string,
    {
      sessionId: string;
      visitorId: string;
      deviceType: string;
      browser: string;
      locale: string;
      referrer: string;
      rows: typeof periodRows;
    }
  >();

  const pageAgg = new Map<
    string,
    { views: number; visitors: Set<string>; durationSum: number; durationCount: number }
  >();
  const deviceCounts = new Map<string, number>();
  const localeCounts = new Map<string, number>();
  const browserCounts = new Map<string, number>();
  const referrerCounts = new Map<string, number>();

  let pageViewsToday = 0;
  let durationSum = 0;
  let durationCount = 0;

  for (const row of periodRows) {
    periodVisitors.add(row.visitorId);
    if (row.createdAt >= todayStart) {
      pageViewsToday++;
      todayVisitors.add(row.visitorId);
    }

    if (row.durationMs > 0) {
      durationSum += row.durationMs;
      durationCount++;
    }

    const dk = formatDayKey(row.createdAt);
    const dayBucket = dayMap.get(dk);
    if (dayBucket) {
      dayBucket.views++;
      dayBucket.visitors.add(row.visitorId);
    }

    const pBucket = pageAgg.get(row.path) ?? {
      views: 0,
      visitors: new Set<string>(),
      durationSum: 0,
      durationCount: 0,
    };
    pBucket.views++;
    pBucket.visitors.add(row.visitorId);
    if (row.durationMs > 0) {
      pBucket.durationSum += row.durationMs;
      pBucket.durationCount++;
    }
    pageAgg.set(row.path, pBucket);

    deviceCounts.set(row.deviceType, (deviceCounts.get(row.deviceType) ?? 0) + 1);
    localeCounts.set(row.locale, (localeCounts.get(row.locale) ?? 0) + 1);
    browserCounts.set(row.browser, (browserCounts.get(row.browser) ?? 0) + 1);

    const refLabel = row.referrer ? row.referrer : "Accès direct";
    referrerCounts.set(refLabel, (referrerCounts.get(refLabel) ?? 0) + 1);

    const sess = sessionMap.get(row.sessionId) ?? {
      sessionId: row.sessionId,
      visitorId: row.visitorId,
      deviceType: row.deviceType,
      browser: row.browser,
      locale: row.locale,
      referrer: row.referrer,
      rows: [],
    };
    sess.rows.push(row);
    sessionMap.set(row.sessionId, sess);
  }

  const dailySeries: DailyPoint[] = Array.from(dayMap.entries()).map(
    ([date, info]) => ({
      date,
      label: info.label,
      views: info.views,
      visitors: info.visitors.size,
    })
  );

  const topPages: TopPageItem[] = Array.from(pageAgg.entries())
    .map(([path, agg]) => ({
      path,
      views: agg.views,
      uniqueVisitors: agg.visitors.size,
      avgDurationSec:
        agg.durationCount > 0
          ? Math.round(agg.durationSum / agg.durationCount / 1000)
          : 0,
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);

  const deviceLabels: Record<string, string> = {
    desktop: "Ordinateur",
    mobile: "Mobile",
    tablet: "Tablette",
  };

  const devices: BreakdownItem[] = Array.from(deviceCounts.entries()).map(
    ([k, v]) => ({ name: deviceLabels[k] ?? k, value: v })
  );

  const locales: BreakdownItem[] = Array.from(localeCounts.entries()).map(
    ([k, v]) => ({ name: k.toUpperCase(), value: v })
  );

  const browsers: BreakdownItem[] = Array.from(browserCounts.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const referrers: BreakdownItem[] = Array.from(referrerCounts.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  // Also grab latest rows overall if periodRows is empty or small so journeys always reflect recent traffic
  const journeySourceRows =
    periodRows.length > 0
      ? periodRows
      : await db
          .select()
          .from(pageViews)
          .orderBy(desc(pageViews.createdAt))
          .limit(100);

  if (periodRows.length === 0 && journeySourceRows.length > 0) {
    for (const row of journeySourceRows) {
      const sess = sessionMap.get(row.sessionId) ?? {
        sessionId: row.sessionId,
        visitorId: row.visitorId,
        deviceType: row.deviceType,
        browser: row.browser,
        locale: row.locale,
        referrer: row.referrer,
        rows: [],
      };
      sess.rows.push(row);
      sessionMap.set(row.sessionId, sess);
    }
  }

  const recentJourneys: UserJourney[] = Array.from(sessionMap.values())
    .map((sess) => {
      const sorted = [...sess.rows].sort(
        (a, b) => a.createdAt.getTime() - b.createdAt.getTime()
      );
      const totalDurationMs = sorted.reduce((acc, r) => acc + r.durationMs, 0);
      return {
        sessionId: sess.sessionId,
        visitorId: sess.visitorId,
        deviceType: sess.deviceType,
        browser: sess.browser,
        locale: sess.locale,
        referrer: sess.referrer || "Accès direct",
        startedAt: sorted[0].createdAt.toISOString(),
        totalDurationSec: Math.round(totalDurationMs / 1000),
        steps: sorted.map((r) => ({
          path: r.path,
          durationSec: Math.round(r.durationMs / 1000),
          at: r.createdAt.toISOString(),
        })),
      };
    })
    .sort(
      (a, b) =>
        new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()
    )
    .slice(0, 15);

  const recentViewsRows = await db
    .select()
    .from(pageViews)
    .orderBy(desc(pageViews.createdAt))
    .limit(25);

  const recentViews: RecentViewItem[] = recentViewsRows.map((r) => ({
    id: r.id,
    path: r.path,
    locale: r.locale,
    deviceType: r.deviceType,
    browser: r.browser,
    durationSec: Math.round(r.durationMs / 1000),
    createdAt: r.createdAt.toISOString(),
  }));

  const sessionCount = sessionMap.size;

  return {
    days,
    uniqueVisitorsTotal: Number(totalsRow?.totalVisitors ?? 0),
    uniqueVisitorsPeriod: periodVisitors.size,
    uniqueVisitorsToday: todayVisitors.size,
    activeNow: Number(activeRow?.activeNow ?? 0),
    pageViewsTotal: Number(totalsRow?.totalViews ?? 0),
    pageViewsPeriod: periodRows.length,
    pageViewsToday,
    avgDurationSec:
      durationCount > 0 ? Math.round(durationSum / durationCount / 1000) : 0,
    avgPagesPerSession:
      sessionCount > 0
        ? Number((periodRows.length / sessionCount).toFixed(1))
        : 0,
    dailySeries,
    topPages,
    devices,
    locales,
    browsers,
    referrers,
    recentJourneys,
    recentViews,
  };
}
