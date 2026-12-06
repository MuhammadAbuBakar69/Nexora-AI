"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Animated Counter using IntersectionObserver + requestAnimationFrame.
 * Provides 60-120fps cubic ease-out number counting without extra runtime overhead.
 */
export function GsapCounter({
  target,
  duration = 2.2,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: {
  target: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [displayedValue, setDisplayedValue] = useState<string>(
    `${prefix}0${decimals > 0 ? "." + "0".repeat(decimals) : ""}${suffix}`
  );

  useEffect(() => {
    if (!spanRef.current || typeof window === "undefined") return;

    let hasAnimated = false;
    let animId = 0;

    const startCounter = () => {
      if (hasAnimated) return;
      hasAnimated = true;

      const startTime = performance.now();
      const durationMs = duration * 1000;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = target * easeOut;

        setDisplayedValue(`${prefix}${currentVal.toFixed(decimals)}${suffix}`);

        if (progress < 1) {
          animId = requestAnimationFrame(step);
        } else {
          setDisplayedValue(`${prefix}${target.toFixed(decimals)}${suffix}`);
        }
      };

      animId = requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            startCounter();
            observer.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(spanRef.current);

      return () => {
        observer.disconnect();
        cancelAnimationFrame(animId);
      };
    } else {
      startCounter();
      return () => cancelAnimationFrame(animId);
    }
  }, [target, duration, decimals, prefix, suffix]);

  return (
    <span ref={spanRef} className={className}>
      {displayedValue}
    </span>
  );
}
