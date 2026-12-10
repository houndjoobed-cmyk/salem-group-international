"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CharRevealProps {
  text: string;
  highlightText?: string;
  highlightClassName?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
}

function renderSplitWords(phrase: string, extraClass = "") {
  const tokens = phrase.split(" ");
  return tokens.map((word, wIdx) => (
    <span
      key={`${word}-${wIdx}`}
      className={cn("inline-block whitespace-nowrap", extraClass)}
    >
      {Array.from(word).map((ch, cIdx) => (
        <span
          key={`${wIdx}-${cIdx}`}
          className="char-unit inline-block will-change-transform"
        >
          {ch}
        </span>
      ))}
      {wIdx < tokens.length - 1 && "\u00A0"}
    </span>
  ));
}

export function CharReveal({
  text,
  highlightText,
  highlightClassName = "text-sgi-red",
  as: Tag = "h2",
  className = "",
  immediate = false,
}: CharRevealProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const chars = rootRef.current?.querySelectorAll(".char-unit");
      if (!chars || chars.length === 0) return;

      if (immediate) {
        gsap.from(chars, {
          yPercent: 75,
          opacity: 0,
          duration: 0.42,
          stagger: 0.015,
          ease: "power3.out",
          clearProps: "transform",
        });
      } else {
        gsap.from(chars, {
          yPercent: 75,
          opacity: 0,
          duration: 0.42,
          stagger: 0.015,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }
    },
    { scope: rootRef, dependencies: [text, highlightText, immediate] }
  );

  return (
    <Tag
      ref={rootRef}
      aria-label={highlightText ? `${text} ${highlightText}` : text}
      className={className}
    >
      <span aria-hidden="true">
        {renderSplitWords(text)}
        {highlightText && (
          <>
            {" "}
            {renderSplitWords(highlightText, highlightClassName)}
          </>
        )}
      </span>
    </Tag>
  );
}
