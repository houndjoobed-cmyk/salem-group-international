"use client";

import { useEffect, useState } from "react";

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  className?: string;
}

export function TypewriterText({
  text,
  speedMs = 30,
  className = "",
}: TypewriterTextProps) {
  const [prevText, setPrevText] = useState(text);
  const [count, setCount] = useState(text.length);
  const [started, setStarted] = useState(false);

  if (text !== prevText) {
    setPrevText(text);
    setCount(0);
    setStarted(false);
  }

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    let current = 0;
    const startDelay = window.setTimeout(() => {
      setStarted(true);
      setCount(0);
    }, 80);

    const interval = window.setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= text.length) {
        window.clearInterval(interval);
      }
    }, speedMs);

    return () => {
      window.clearTimeout(startDelay);
      window.clearInterval(interval);
    };
  }, [text, speedMs]);

  const visibleCount = started ? count : text.length;
  const typed = text.slice(0, visibleCount);
  const remaining = text.slice(visibleCount);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">
        {typed}
        <span className="inline-block w-[3px] h-[0.9em] align-middle bg-sgi-red-bright ml-1 animate-sgi-caret" />
        {remaining && <span className="opacity-0">{remaining}</span>}
      </span>
    </span>
  );
}
