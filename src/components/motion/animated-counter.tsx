"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AnimatedCounterProps {
  value: string;
  suffix?: string;
  locale?: string;
  className?: string;
  suffixClassName?: string;
}

export function AnimatedCounter({
  value,
  suffix = "",
  locale = "fr",
  className = "",
  suffixClassName = "text-sgi-red ml-0.5 text-lg sm:text-xl",
}: AnimatedCounterProps) {
  const elRef = useRef<HTMLSpanElement>(null);

  const normalized = value.replace(",", ".").trim();
  const numericTarget = Number(normalized);
  const isValidNumber = Number.isFinite(numericTarget);
  const decimals = normalized.includes(".")
    ? normalized.split(".")[1]?.length ?? 0
    : 0;

  const formatDisplay = (n: number) => {
    const fixed = n.toFixed(decimals);
    return locale === "fr" ? fixed.replace(".", ",") : fixed;
  };

  useGSAP(
    () => {
      if (!isValidNumber || !elRef.current) return;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const counter = { val: 0 };
      const targetEl = elRef.current;

      gsap.to(counter, {
        val: numericTarget,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: targetEl,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          targetEl.textContent = formatDisplay(counter.val);
        },
      });
    },
    { scope: elRef, dependencies: [value, locale] }
  );

  return (
    <span className={className}>
      <span ref={elRef}>
        {isValidNumber ? formatDisplay(numericTarget) : value}
      </span>
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </span>
  );
}
