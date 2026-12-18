"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "animejs";
import { CheckCircle2, Cpu, Database, Lock, ShieldCheck } from "lucide-react";
import { SITE_TEXT } from "@/content/site-text";
import { GsapSplitText } from "@/components/animations/gsap-split-text";

const STAGE_ICONS = [ShieldCheck, Lock, Database, Cpu];

const STORY_STAGES = SITE_TEXT.scrollStory.stages.map((stage, idx) => ({
  ...stage,
  icon: STAGE_ICONS[idx % STAGE_ICONS.length],
}));

export function ScrollStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const inspectorRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        end: "bottom 45%",
        onUpdate: (self) => {
          setScrollRatio(self.progress);
        },
      });

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        if (!reducedMotion) {
          gsap.fromTo(
            el,
            { y: 16, opacity: 0.9 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power2.out",
              clearProps: "all",
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !inspectorRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const anim = animate(inspectorRef.current, {
      opacity: [0.6, 1],
      translateY: [6, 0],
      duration: 280,
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [activeIndex]);

  const current = STORY_STAGES[activeIndex] || STORY_STAGES[0];
  const CurrentIcon = current.icon;

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 bg-transparent border-b border-slate-200/80 relative overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md border border-sky-200/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-sky-700 shadow-2xs mb-4">
            <span>{SITE_TEXT.scrollStory.eyebrow}</span>
          </div>
          <GsapSplitText
            text={SITE_TEXT.scrollStory.heading}
            className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight"
          />
          <p className="mt-3.5 text-base font-medium text-slate-700 leading-[1.65]">
            {SITE_TEXT.scrollStory.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Telemetry Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-slate-200/95 ring-1 ring-slate-900/[0.04] p-6 sm:p-7 shadow-[0_22px_55px_rgba(15,23,42,0.08)]">
              {/* Thin Minimal Progress Bar Synced to Section Scroll */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-2">
                  <span>Pipeline Stage {current.step} / 04</span>
                  <span className="font-mono text-slate-600">{current.status}</span>
                </div>
                <div className="h-1 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-500 transition-[width] duration-200"
                    style={{
                      width: `${Math.max(18, Math.round(scrollRatio * 100))}%`,
                    }}
                  />
                </div>
              </div>

              <div ref={inspectorRef} className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-2xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center">
                      <CurrentIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-slate-400 block">
                        Stage {current.step}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {current.label}
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                </div>

                <div className="rounded-2xl bg-[#0F172A] text-slate-100 p-4 font-mono text-xs overflow-x-auto leading-relaxed">
                  <pre>
                    <code>{current.payload}</code>
                  </pre>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <span className="text-slate-500">{current.metricLabel}</span>
                  <span className="font-mono font-bold text-slate-900">
                    {current.metricValue}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrollytelling Steps */}
          <div className="lg:col-span-7 relative pl-6 border-l border-slate-200/80 space-y-6">
            {STORY_STAGES.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={item.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-2xl border p-6 sm:p-7 transition-all cursor-pointer ${isActive
                      ? "bg-white border-sky-300 ring-1 ring-sky-200/80 shadow-[0_16px_42px_rgba(14,165,233,0.12)]"
                      : "bg-white/95 backdrop-blur-md border-slate-200/90 shadow-xs hover:bg-white hover:border-slate-300"
                    }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-8 w-2.5 h-2.5 rounded-full border-2 border-white transition-colors ${isActive ? "bg-sky-500 ring-4 ring-sky-100" : "bg-slate-300"
                      }`}
                  />

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-semibold text-sky-600">
                      {item.step} — {item.label}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {item.metricValue}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
