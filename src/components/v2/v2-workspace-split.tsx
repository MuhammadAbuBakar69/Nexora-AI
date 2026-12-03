"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, FileText, GitBranch, Layers } from "lucide-react";

export function V2WorkspaceSplit() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".v2-split-box",
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-[2.375rem] font-extrabold tracking-[-0.03em] text-[#111111] leading-[1.15]">
            Your all-in-one AI
            <br />
            gateway workspace
          </h2>
          <p className="mt-3.5 text-base font-medium text-slate-600 leading-[1.65]">
            Provision keys, enforce token allowances, and inspect latency in one unified platform. Keep every request accountable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Visual Showcase Card matching reference */}
          <div className="v2-split-box flex flex-col">
            <div className="relative rounded-3xl border border-slate-100 bg-[radial-gradient(circle_at_50%_45%,rgba(219,234,254,0.72),rgba(248,250,255,0.95)_75%)] p-6 sm:p-7 min-h-[270px] flex flex-col justify-center gap-3 overflow-hidden">
              <div className="flex items-start gap-2.5">
                <div className="flex-1 rounded-2xl bg-white border border-slate-100 p-3.5 shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
                  <p className="text-xs font-bold text-slate-900 mb-1">
                    Unified edge router setup
                  </p>
                  <p className="text-[11px] text-slate-400 mb-2.5">
                    Route requests across Gemini, OpenAI, and Claude...
                  </p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-600">
                      Live
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-700">
                      18ms
                    </span>
                  </div>
                </div>

                {/* Floating file pill matching "Vintage app.pdf" */}
                <div className="hidden sm:flex items-center gap-2 rounded-xl bg-white border border-slate-100 px-3 py-2 shadow-[0_10px_24px_rgba(15,23,42,0.08)] mt-4">
                  <div className="w-6 h-6 rounded bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-slate-800 whitespace-nowrap">
                      gateway-spec.json
                    </p>
                    <p className="text-[9px] text-slate-400">2.4 KB</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 border border-slate-100 p-3.5 shadow-[0_8px_24px_rgba(15,23,42,0.05)] flex items-center gap-3 w-[92%]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    Failover synced with US-West PoP
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">
                    Zero packet drop • Gemini 3.8 Flash primary
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 px-1">
              <div className="flex items-center gap-2 mb-1.5">
                <Layers className="w-4 h-4 text-sky-600" />
                <h3 className="text-sm sm:text-base font-bold text-[#111111]">
                  Turn prompts into production APIs
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Break down multi-provider endpoints cleanly, track token consumption in real time, and ship reliably.
              </p>
            </div>
          </div>

          {/* Right Visual Showcase Card matching reference */}
          <div className="v2-split-box flex flex-col">
            <div className="relative rounded-3xl border border-slate-100 bg-[radial-gradient(circle_at_50%_45%,rgba(224,242,254,0.8),rgba(248,250,255,0.95)_75%)] p-6 sm:p-7 min-h-[270px] flex flex-col justify-center gap-3 overflow-hidden">
              <div className="rounded-2xl bg-white border border-slate-100 p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                    <span className="text-xs font-bold text-slate-900">
                      Growth Tier Pool
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                    Active
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div className="rounded-xl bg-slate-50/90 p-2.5 border border-slate-100">
                    <span className="text-[10px] text-slate-400 block">Monthly Cap</span>
                    <span className="font-bold text-slate-900">75M Tokens</span>
                  </div>
                  <div className="rounded-xl bg-slate-50/90 p-2.5 border border-slate-100">
                    <span className="text-[10px] text-slate-400 block">Safepay PKR</span>
                    <span className="font-bold text-slate-900">Rs69,720</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px]">
                  <span className="text-slate-500 font-medium">
                    12/01/2026 - 12/31/2026
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                    Verified Rail
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 px-1">
              <div className="flex items-center gap-2 mb-1.5">
                <GitBranch className="w-4 h-4 text-[#0284C7]" />
                <h3 className="text-sm sm:text-base font-bold text-[#111111]">
                  Collaborate better &amp; finish fast
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Assign team keys, set billing limits, and accept Safepay, PayFast, or SadaPay payments effortlessly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
