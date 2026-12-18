"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "span";

export interface GsapSplitTextProps {
  text?: string;
  lines?: string[];
  as?: HeadingTag;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Splits a heading into clipped word spans and animates each word upward on
 * scroll with GSAP + ScrollTrigger while preserving screen-reader text and
 * respecting prefers-reduced-motion.
 */
export function GsapSplitText({
  text = "",
  lines,
  as = "h2",
  className = "",
  delay = 0,
  stagger = 0.045,
  duration = 0.65,
  immediate = false,
}: GsapSplitTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const lineList = (lines && lines.length ? lines : [text]).map((l) => l.trim()).filter(Boolean);
  const fullText = lineList.join(" ");

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll<HTMLElement>(".gsap-split-word");
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease: "power3.out",
          clearProps: "transform",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
              }),
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, duration, fullText, immediate, stagger]);

  const Tag = as;

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      aria-label={fullText}
      className={className}
    >
      {lineList.map((line, lineIdx) => {
        const words = line.split(/\s+/);
        return (
          <React.Fragment key={`${lineIdx}-${line}`}>
            {words.map((word, wordIdx) => (
              <React.Fragment key={`${lineIdx}-${wordIdx}-${word}`}>
                <span
                  aria-hidden="true"
                  className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
                >
                  <span className="gsap-split-word inline-block will-change-transform">
                    {word}
                  </span>
                </span>
                {wordIdx < words.length - 1 ? " " : ""}
              </React.Fragment>
            ))}
            {lineIdx < lineList.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
