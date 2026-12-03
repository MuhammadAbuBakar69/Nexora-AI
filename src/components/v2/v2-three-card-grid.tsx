"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, FileText, LayoutGrid, Plus } from "lucide-react";

export function V2ThreeCardGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !gridRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".v2-three-card",
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-[2.375rem] font-extrabold tracking-[-0.03em] text-[#111111] leading-[1.15]">
            Plan endpoints and route
            <br />
            models effortlessly
          </h2>
          <p className="mt-3.5 text-base font-medium text-slate-600 leading-[1.65]">
            Simplify key governance with tools that help you monitor tokens, prioritize fallbacks, and collaborate clearly.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Perfectly organized stack matching Google Drive / Dropbox / Notion */}
          <div className="v2-three-card flex flex-col">
            <div className="h-48 rounded-2xl border border-slate-100 bg-[radial-gradient(circle_at_50%_40%,rgba(219,234,254,0.85),rgba(248,250,255,0.95)_75%)] p-5 flex flex-col justify-center gap-2 overflow-hidden">
              <div className="rounded-lg bg-white/85 border border-slate-100 px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-2xs mx-4">
                Google Gemini 3.8
              </div>
              <div className="rounded-lg bg-white/95 border border-slate-100 px-3 py-1.5 text-[11px] font-medium text-slate-700 shadow-2xs mx-2">
                OpenAI GPT-4o
              </div>
              <div className="rounded-xl bg-white border border-slate-100 px-3.5 py-2.5 shadow-[0_10px_24px_rgba(15,23,42,0.07)] flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">Anthropic Claude</p>
                  <p className="text-[10px] text-slate-400">Create and update quotas</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
            </div>
            <div className="mt-4 px-1">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <h3 className="text-[0.9375rem] font-bold text-[#111111]">Perfectly organized</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Manage API routes, sync team limits, and stay on top of usage ceilings.
              </p>
            </div>
          </div>

          {/* Card 2: Available Integrations Popover */}
          <div className="v2-three-card flex flex-col">
            <div className="h-48 rounded-2xl border border-slate-100 bg-[radial-gradient(circle_at_50%_40%,rgba(219,234,254,0.85),rgba(248,250,255,0.95)_75%)] p-5 flex items-center justify-center overflow-hidden">
              <div className="w-full max-w-[210px] rounded-xl bg-white border border-slate-100 p-3.5 shadow-[0_12px_28px_rgba(15,23,42,0.08)] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-sky-50 text-sky-600 font-bold text-[10px] flex items-center justify-center">
                      SP
                    </span>
                    <span className="text-xs font-bold text-slate-900">Safepay</span>
                  </div>
                  {/* Simulated active pill switch */}
                  <span className="w-7 h-4 rounded-full bg-sky-500 inline-flex items-center justify-end p-0.5">
                    <span className="w-3 h-3 rounded-full bg-white" />
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 leading-snug">
                  Accept instant PKR 3DS card &amp; Raast quota billing.
                </p>
                <div className="inline-flex items-center px-2.5 py-1 rounded border border-slate-200 text-[10px] font-semibold text-slate-700">
                  Manage rail
                </div>
              </div>
            </div>
            <div className="mt-4 px-1">
              <div className="flex items-center gap-2 mb-1">
                <LayoutGrid className="w-4 h-4 text-sky-600" />
                <h3 className="text-[0.9375rem] font-bold text-[#111111]">Available integrations</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Access frontier model endpoints and local payment rails ready for production.
              </p>
            </div>
          </div>

          {/* Card 3: Upload / Policy Document Card */}
          <div className="v2-three-card flex flex-col">
            <div className="h-48 rounded-2xl border border-slate-100 bg-[radial-gradient(circle_at_50%_40%,rgba(219,234,254,0.85),rgba(248,250,255,0.95)_75%)] p-5 flex flex-col items-center justify-center gap-2.5 overflow-hidden">
              <div className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-100 px-3 py-1 text-[10px] font-semibold text-slate-700 shadow-xs">
                <Plus className="w-3 h-3" />
                <span>Add policy</span>
              </div>
              <div className="w-full max-w-[225px] rounded-xl bg-white border border-slate-100 p-3 shadow-[0_12px_28px_rgba(15,23,42,0.08)]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                      <FileText className="w-3 h-3" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-900 truncate">
                      quota-policy.json
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400">50%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full w-1/2 rounded-full bg-sky-500" />
                </div>
                <p className="text-[9px] text-slate-400 mt-1.5">
                  2.4 MB • SHA-256 checksum verified
                </p>
              </div>
            </div>
            <div className="mt-4 px-1">
              <div className="flex items-center gap-2 mb-1">
                <FileText className="w-4 h-4 text-amber-500" />
                <h3 className="text-[0.9375rem] font-bold text-[#111111]">Upload Documents</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Configure high-value system prompts and semantic cache rules for your team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
