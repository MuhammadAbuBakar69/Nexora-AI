"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "locomotive-scroll/locomotive-scroll.css";

interface LocomotiveScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Initializes Locomotive Scroll v5 (Lenis-powered) for the landing page
 * and keeps GSAP ScrollTrigger synchronized on every scroll frame.
 */
export function LocomotiveScrollProvider({
  children,
}: LocomotiveScrollProviderProps) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    let locomotive: import("locomotive-scroll").default | null = null;
    let isUnmounted = false;
    const htmlEl = document.documentElement;
    const prevScrollBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = "auto";

    (async () => {
      const { default: LocomotiveScroll } = await import("locomotive-scroll");
      if (isUnmounted) return;

      locomotive = new LocomotiveScroll({
        lenisOptions: {
          lerp: 0.085,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.5,
        },
        scrollCallback: () => {
          ScrollTrigger.update();
        },
      });

      requestAnimationFrame(() => {
        if (!isUnmounted) {
          ScrollTrigger.refresh();
        }
      });
    })();

    return () => {
      isUnmounted = true;
      htmlEl.style.scrollBehavior = prevScrollBehavior;
      if (locomotive) {
        locomotive.destroy();
        locomotive = null;
      }
    };
  }, []);

  return <>{children}</>;
}
