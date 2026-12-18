"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { SITE_TEXT } from "@/content/site-text";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";
import { GsapSplitText } from "@/components/animations/gsap-split-text";

export function CtaBanner() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !cardRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
      <section className="relative py-20 sm:py-24 bg-transparent border-b border-slate-200/80 select-none font-sans overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={cardRef}
            className="relative rounded-3xl border border-slate-200/95 bg-white/95 backdrop-blur-md p-8 sm:p-14 text-center overflow-hidden shadow-[0_24px_65px_rgba(15,23,42,0.09)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full opacity-75"
              style={{
                background:
                  "radial-gradient(circle, rgba(219,234,254,0.85) 0%, rgba(250,251,255,0) 70%)",
              }}
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-medium text-slate-600 shadow-2xs mb-5">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>{SITE_TEXT.ctaBanner.badge}</span>
              </div>

              <GsapSplitText
                text={SITE_TEXT.ctaBanner.heading}
                className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight mb-4"
              />

              <p className="text-base font-medium text-slate-600 leading-[1.65] mb-8">
                {SITE_TEXT.ctaBanner.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/signup"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] hover:bg-slate-800 text-white text-sm font-semibold px-7 py-3 shadow-[0_10px_25px_-8px_rgba(15,23,42,0.35)] transition-all"
                >
                  <span>{SITE_TEXT.ctaBanner.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-sm font-semibold px-7 py-3 shadow-xs transition-all"
                >
                  <Terminal className="w-4 h-4 text-slate-500" />
                  <span>{SITE_TEXT.ctaBanner.secondaryCta}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      );
}
