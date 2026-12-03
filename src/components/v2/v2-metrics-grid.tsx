"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Clock, Heart, ShieldCheck } from "lucide-react";

const METRIC_ITEMS = [
  {
    icon: ShieldCheck,
    ringClass: "bg-sky-50 border-sky-200 text-sky-600",
    title: "Entire gateway unified",
    desc: "Keep every model on the same OpenAI schema with scoped API keys and predictable zero-overdraft caps.",
  },
  {
    icon: Clock,
    ringClass: "bg-emerald-50 border-emerald-200 text-emerald-600",
    title: "5 minutes to integrate",
    desc: "Swap a single base URL to unlock automatic multi-provider failover and save hours of boilerplate wiring.",
  },
  {
    icon: ArrowDown,
    ringClass: "bg-slate-100 border-slate-200 text-slate-700",
    title: "40% lower token spend",
    desc: "Semantic vector caching and strict workspace allowances eliminate runaway upstream cloud bills.",
  },
  {
    icon: Heart,
    ringClass: "bg-rose-50 border-rose-200 text-rose-500",
    title: "99.99% Anycast uptime",
    desc: "Route inference requests cleanly across 32 edge points of presence with zero-data retention.",
  },
];

export function V2MetricsGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".v2-metric-cell",
        { opacity: 0.92, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="text-center text-3xl sm:text-[2.375rem] font-extrabold tracking-[-0.03em] text-[#111111] leading-[1.15] mb-14">
          Simplify AI routing
          <br />
          for modern teams
        </h2>

        {/* 2x2 Quadrant Cross-Hairline Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2">
          {/* Center cross hairlines + subtle intersection dot matching reference */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-100 -translate-x-1/2 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-slate-100 -translate-y-1/2 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border border-slate-200 items-center justify-center pointer-events-none"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          </div>

          {METRIC_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="v2-metric-cell px-6 sm:px-10 py-10 flex flex-col items-center text-center"
              >
                <div
                  className={`w-8 h-8 rounded-full border ${item.ringClass} flex items-center justify-center mb-4`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#111111] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 max-w-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
