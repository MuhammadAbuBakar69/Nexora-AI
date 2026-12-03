"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock, Layers, ShieldCheck, TrendingDown, Zap } from "lucide-react";
import { GsapCounter } from "@/components/animations/gsap-animator";
import Threads from "@/components/ui/threads";
import RotatingText from "@/components/ui/rotating-text";
import { SITE_TEXT } from "@/content/site-text";

export function MetricsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".metric-quad-item",
        { opacity: 0.9, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const quadrantStyles = [
    {
      icon: Zap,
      iconColor: "text-sky-600",
      ringBg: "bg-sky-50 border-sky-200/80",
    },
    {
      icon: Clock,
      iconColor: "text-emerald-600",
      ringBg: "bg-emerald-50 border-emerald-200/80",
    },
    {
      icon: TrendingDown,
      iconColor: "text-sky-600",
      ringBg: "bg-sky-50 border-sky-200/80",
    },
    {
      icon: ShieldCheck,
      iconColor: "text-rose-600",
      ringBg: "bg-rose-50 border-rose-200/80",
    },
  ];

  const quadrants = SITE_TEXT.metrics.quadrants.map((q, idx) => ({
    ...q,
    ...quadrantStyles[idx % quadrantStyles.length],
  }));

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-28 bg-white border-b border-slate-200/80 overflow-hidden"
    >
      {/* Interactive WebGL Threads Wave Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Threads
          color="#0284C7"
          accentColor="#7DD3FC"
          lineCount={90}
          thickness={0.6}
          softness={1.3}
          amplitude={1.6}
          distance={0.4}
          waves={1.05}
          speed={0.55}
          split={0.04}
          fray={0.5}
          angle={22}
          taper={0.85}
          brightness={1.35}
          parting={0.18}
          enableMouseInteraction
          fade={0.35}
          opacity={0.42}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="[text-wrap:wrap] text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.2]">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2">
              <span>{SITE_TEXT.metrics.headingPrefix}</span>
              <RotatingText
                texts={SITE_TEXT.metrics.rotatingWords}
                effect="slide"
                direction="up"
                highlight
                highlightColor="#0284C7"
                staggerFrom="last"
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1"
                mainClassName="rounded-xl font-extrabold tracking-[-0.025em] shadow-sm"
                rotationInterval={2200}
              />
            </span>
            <br />
            {SITE_TEXT.metrics.headingSuffix}
          </h2>
          <p className="mt-4 text-base sm:text-lg md:text-[1.1875rem] font-medium text-slate-700 leading-[1.65]">
            {SITE_TEXT.metrics.subtitle}
          </p>
        </div>

        {/* 2x2 Architectural Crosshair Divider Grid over Threads Backdrop */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 rounded-3xl bg-white/75 backdrop-blur-[2px] border border-slate-200/80 shadow-[0_12px_42px_-16px_rgba(15,23,42,0.06)]">
          {/* Center intersection dot */}
          <div
            aria-hidden="true"
            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border border-slate-200 items-center justify-center z-10 shadow-2xs"
          >
            <span className="w-2 h-2 rounded-full bg-slate-300" />
          </div>

          {quadrants.map((q, idx) => {
            const Icon = q.icon;
            const borderClasses = [
              "md:border-r md:border-b border-b border-slate-200/80",
              "md:border-b border-b border-slate-200/80",
              "md:border-r border-b md:border-b-0 border-slate-200/80",
              "",
            ][idx];

            return (
              <div
                key={idx}
                className={`metric-quad-item p-8 sm:p-12 text-center flex flex-col items-center ${borderClasses}`}
              >
                <div
                  className={`w-12 h-12 rounded-full border ${q.ringBg} flex items-center justify-center mb-5`}
                >
                  <Icon className={`w-5 h-5 ${q.iconColor}`} />
                </div>
                <h3 className="text-lg sm:text-[1.375rem] font-extrabold tracking-tight text-[#0F172A] mb-2.5">
                  {q.titlePrefix}
                  <GsapCounter
                    target={q.target}
                    decimals={q.decimals ?? 0}
                    duration={1.8}
                  />
                  {q.titleSuffix}
                </h3>
                <p className="text-sm sm:text-base font-medium text-slate-600 max-w-sm leading-relaxed">
                  {q.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
