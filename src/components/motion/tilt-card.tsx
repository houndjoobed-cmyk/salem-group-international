"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  showBottomBar?: boolean;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 4,
  showBottomBar = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = cardRef.current;
      if (!el) return;

      const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!canHover || prefersReduced) return;

      const rxTo = gsap.quickTo(el, "rotateX", {
        duration: 0.35,
        ease: "power2.out",
      });
      const ryTo = gsap.quickTo(el, "rotateY", {
        duration: 0.35,
        ease: "power2.out",
      });

      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        rxTo(-relY * maxTilt * 2);
        ryTo(relX * maxTilt * 2);
      };

      const onLeave = () => {
        rxTo(0);
        ryTo(0);
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);

      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: cardRef, dependencies: [maxTilt] }
  );

  return (
    <div style={{ perspective: "900px" }} className="h-full">
      <div
        ref={cardRef}
        className={cn(
          "group relative h-full will-change-transform",
          className
        )}
      >
        {children}
        {showBottomBar && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3px] sgi-gradient-red origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
          />
        )}
      </div>
    </div>
  );
}
