"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function getOrCreateId(storage: Storage, key: string): string {
  const existing = storage.getItem(key);
  if (existing) return existing;
  const generated =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  storage.setItem(key, generated);
  return generated;
}

function getExternalReferrer(): string {
  if (typeof document === "undefined" || !document.referrer) return "";
  try {
    const refUrl = new URL(document.referrer);
    if (refUrl.host === window.location.host) return "";
    return refUrl.hostname.slice(0, 200);
  } catch {
    return "";
  }
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const currentViewRef = useRef<{
    id: number | null;
    sessionId: string;
    startedAt: number;
  } | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api")) {
      return;
    }

    let cancelled = false;
    const visitorId = getOrCreateId(window.localStorage, "sgi_vid");
    const sessionId = getOrCreateId(window.sessionStorage, "sgi_sid");
    const firstSegment = pathname.split("/")[1];
    const locale = firstSegment === "en" ? "en" : "fr";
    const referrer = getExternalReferrer();
    const startedAt = Date.now();

    const flushDuration = () => {
      const current = currentViewRef.current;
      if (!current || !current.id) return;
      const durationMs = Math.min(
        3_600_000,
        Math.max(0, Date.now() - current.startedAt)
      );
      if (durationMs < 200) return;

      const payload = JSON.stringify({
        type: "duration",
        id: current.id,
        sessionId: current.sessionId,
        durationMs,
      });

      if (typeof navigator !== "undefined" && navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/track", blob);
      } else {
        fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    };

    currentViewRef.current = { id: null, sessionId, startedAt };

    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "pageview",
        visitorId,
        sessionId,
        path: pathname,
        locale,
        referrer,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.id === "number" && currentViewRef.current) {
          currentViewRef.current.id = data.id;
        }
      })
      .catch(() => {});

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        flushDuration();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", flushDuration);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pagehide", flushDuration);
      flushDuration();
    };
  }, [pathname]);

  return null;
}
