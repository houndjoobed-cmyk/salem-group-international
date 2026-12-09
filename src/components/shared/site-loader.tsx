"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export function SiteLoader() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);

  const [prevPathname, setPrevPathname] = useState(pathname);
  const [visible, setVisible] = useState(true);
  const [mode, setMode] = useState<"initial" | "route">("initial");
  const [svgKey, setSvgKey] = useState(1);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setVisible(true);
    setMode("route");
    setSvgKey((k) => k + 1);
  }

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let durationMs = mode === "initial" ? 2600 : 950;
    if (mode === "initial") {
      const seen = sessionStorage.getItem("sgi_loader_seen");
      if (seen) {
        durationMs = 950;
      } else {
        sessionStorage.setItem("sgi_loader_seen", "1");
      }
    }

    if (prefersReduced) {
      durationMs = 350;
    }

    const el = overlayRef.current;
    if (el) {
      gsap.killTweensOf(el);
      gsap.set(el, { opacity: 1, pointerEvents: "auto" });
    }

    const timer = window.setTimeout(() => {
      if (!overlayRef.current) {
        setVisible(false);
        return;
      }
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: "power2.out",
        onComplete: () => {
          setVisible(false);
        },
      });
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [pathname, mode]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-live="polite"
      aria-label="SALEM GROUP INTERNATIONAL"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/98 backdrop-blur-md"
    >
      <div className="relative flex flex-col items-center gap-4 px-6">
        <div
          className={
            mode === "initial"
              ? "w-64 sm:w-80 h-48 sm:h-60 flex items-center justify-center"
              : "w-44 sm:w-52 h-32 sm:h-40 flex items-center justify-center"
          }
        >
          {/* Cache-busting query string guarantees SMIL animation restarts cleanly */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={svgKey}
            src={`/sgi-trace.svg?v=${svgKey}`}
            alt="SGI Tracé"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.26em] uppercase text-sgi-blue">
          <span>VISION</span>
          <span className="h-1.5 w-1.5 rounded-full bg-sgi-red" />
          <span>ACTION</span>
          <span className="h-1.5 w-1.5 rounded-full bg-sgi-red" />
          <span>EXCELLENCE</span>
        </div>
      </div>
    </div>
  );
}
