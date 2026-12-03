"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import { ClientOrbitalField } from "@/components/animations/client-orbital-field";

interface PageHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

/**
 * Unified hero banner mirroring the main orbital Hero's typography,
 * soft sky-blue radial aura, Three.js particle rings, and GSAP entrance.
 */
export function PageHero({
  badge,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!heroRef.current || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".page-hero-stagger",
        { opacity: 0.92, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "all",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden bg-white border-b border-slate-200/80"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_12%,rgba(219,234,254,0.65)_0%,rgba(248,250,255,0.4)_50%,#ffffff_100%)] pointer-events-none"
      />
      <ClientOrbitalField className="absolute inset-0 w-full h-full opacity-75" />

      {/* Subtle concentric orbital rings matching the main Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <svg viewBox="0 0 1200 520" className="w-[1100px] max-w-none h-[520px] opacity-65" fill="none">
          {[190, 290, 390, 495].map((r) => (
            <circle key={r} cx="600" cy="260" r={r} stroke="#E2E8F0" strokeWidth="1" />
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="page-hero-stagger inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200/80 px-4 py-1.5 text-xs font-medium text-slate-700 shadow-xs mb-6">
          <Sparkles className="w-3.5 h-3.5 text-sky-600" />
          <span>{badge}</span>
        </div>

        <h1 className="page-hero-stagger font-sans text-4xl sm:text-5xl md:text-[3.25rem] font-extrabold tracking-[-0.035em] text-[#0F172A] leading-[1.08] mb-5">
          {title}
        </h1>

        <p className="page-hero-stagger text-base sm:text-[1.0625rem] font-medium text-slate-600 max-w-2xl mx-auto leading-[1.65] mb-8">
          {subtitle}
        </p>

        {(primaryCta || secondaryCta) && (
          <div className="page-hero-stagger flex flex-col sm:flex-row items-center justify-center gap-3">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] hover:bg-slate-800 text-white text-sm font-semibold px-6 py-3 shadow-[0_10px_25px_-8px_rgba(15,23,42,0.45)] transition-all"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-sm font-semibold px-6 py-3 shadow-xs transition-all"
              >
                <span>{secondaryCta.label}</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
