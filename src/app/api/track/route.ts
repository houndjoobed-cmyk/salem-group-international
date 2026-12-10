import { NextRequest, NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { pageViews } from "@/db/schema";

const pageviewSchema = z.object({
  type: z.literal("pageview"),
  visitorId: z.string().trim().min(4).max(120),
  sessionId: z.string().trim().min(4).max(120),
  path: z.string().trim().min(1).max(300),
  locale: z.enum(["fr", "en"]).optional().default("fr"),
  referrer: z.string().trim().max(300).optional().default(""),
});

const durationSchema = z.object({
  type: z.literal("duration"),
  id: z.number().int().positive(),
  sessionId: z.string().trim().min(4).max(120),
  durationMs: z.number().int().min(0).max(3_600_000),
});

const trackSchema = z.discriminatedUnion("type", [
  pageviewSchema,
  durationSchema,
]);

function parseUserAgent(ua: string): { deviceType: string; browser: string } {
  const lower = ua.toLowerCase();

  let deviceType = "desktop";
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(lower)) {
    deviceType = "tablet";
  } else if (/mobi|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(lower)) {
    deviceType = "mobile";
  }

  let browser = "Autre";
  if (lower.includes("edg/")) {
    browser = "Edge";
  } else if (lower.includes("opr/") || lower.includes("opera")) {
    browser = "Opera";
  } else if (lower.includes("chrome/") && !lower.includes("chromium")) {
    browser = "Chrome";
  } else if (lower.includes("firefox/")) {
    browser = "Firefox";
  } else if (lower.includes("safari/") && !lower.includes("chrome/")) {
    browser = "Safari";
  }

  return { deviceType, browser };
}

export async function POST(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  if (/bot|crawl|spider|slurp|headless|lighthouse/i.test(ua)) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = trackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const data = parsed.data;

  if (data.type === "pageview") {
    const portalSlug = process.env.ADMIN_PORTAL_SLUG?.trim().replace(
      /^\/+|\/+$/g,
      ""
    );
    if (
      data.path.startsWith("/admin") ||
      data.path.startsWith("/api") ||
      (portalSlug && data.path.startsWith(`/${portalSlug}`))
    ) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    const { deviceType, browser } = parseUserAgent(ua);
    const [inserted] = await db
      .insert(pageViews)
      .values({
        visitorId: data.visitorId,
        sessionId: data.sessionId,
        path: data.path,
        locale: data.locale,
        referrer: data.referrer,
        deviceType,
        browser,
        durationMs: 0,
      })
      .returning({ id: pageViews.id });

    return NextResponse.json({ ok: true, id: inserted?.id ?? null });
  }

  await db
    .update(pageViews)
    .set({ durationMs: data.durationMs })
    .where(
      and(
        eq(pageViews.id, data.id),
        eq(pageViews.sessionId, data.sessionId)
      )
    );

  return NextResponse.json({ ok: true });
}
