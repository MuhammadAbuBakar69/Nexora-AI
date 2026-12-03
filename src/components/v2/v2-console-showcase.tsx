"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bell, Search } from "lucide-react";

const COLUMNS = [
  {
    name: "Queued",
    cards: [
      { title: "Configure edge PoP rules", tag: "Ingress", tone: "bg-sky-50 text-sky-700" },
      { title: "Generate staging bearer key", tag: "Auth", tone: "bg-slate-100 text-slate-700" },
    ],
  },
  {
    name: "Active Routing",
    cards: [
      { title: "Gemini 3.8 Flash primary", tag: "18ms", tone: "bg-emerald-50 text-emerald-700" },
      { title: "GPT-4o failover rule", tag: "Ready", tone: "bg-sky-50 text-sky-700" },
    ],
  },
  {
    name: "Quota Governed",
    cards: [
      { title: "Growth Pool · 75M cap", tag: "RLS", tone: "bg-amber-50 text-amber-700" },
      { title: "Semantic cache warm", tag: "Hit 38%", tone: "bg-emerald-50 text-emerald-700" },
    ],
  },
  {
    name: "Settled",
    cards: [
      { title: "Safepay 3DS webhook", tag: "PAID", tone: "bg-[#ECFEFF] text-[#0E7490]" },
      { title: "Zero-Data Retention audit", tag: "SOC2", tone: "bg-slate-100 text-slate-700" },
    ],
  },
];

export function V2ConsoleShowcase() {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !frameRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { opacity: 0.92, y: 20, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: frameRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, frameRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-[2.375rem] font-extrabold tracking-[-0.03em] text-[#111111] leading-[1.15]">
            Smart AI management
            <br />
            for growing teams
          </h2>
          <p className="mt-3.5 text-base font-medium text-slate-600 leading-[1.65]">
            Govern API keys, monitor latency, and track customer consumption with a platform built for developer speed.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/signup"
              className="rounded-lg bg-[#111111] hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 transition-colors"
            >
              Get started free
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold px-5 py-2.5 transition-colors"
            >
              Launch console
            </Link>
          </div>
        </div>

        {/* Full Bright Dashboard Preview anchored over Sky Halo */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(186,230,253,0.45)_0%,rgba(255,255,255,0)_70%)] blur-xl pointer-events-none"
          />

          <div
            ref={frameRef}
            className="relative rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_70px_-20px_rgba(15,23,42,0.16)] overflow-hidden"
          >
            {/* Dashboard Top Chrome */}
            <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[#111111] inline-flex items-center justify-center text-white text-[9px] font-bold">
                    N
                  </span>
                  <span className="text-xs font-bold text-[#111111]">Nexora AI</span>
                </div>
                <span className="text-xs font-semibold text-slate-900 hidden sm:inline">
                  Dashboard
                </span>
              </div>

              <div className="flex items-center gap-3 text-slate-400">
                <Search className="w-3.5 h-3.5" />
                <Bell className="w-3.5 h-3.5" />
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-[10px] font-bold flex items-center justify-center">
                  NX
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Compact Sidebar */}
              <div className="hidden md:block md:col-span-2 border-r border-slate-100 p-3 space-y-1 bg-slate-50/40 text-[11px]">
                {["Dashboard", "API Keys", "Models", "Quotas", "Billing", "Security"].map(
                  (label, i) => (
                    <div
                      key={label}
                      className={`px-2.5 py-1.5 rounded-lg ${
                        i === 0
                          ? "bg-white border border-slate-200/70 font-semibold text-slate-900 shadow-2xs"
                          : "text-slate-500"
                      }`}
                    >
                      {label}
                    </div>
                  )
                )}
              </div>

              {/* 4-Column Board matching right screenshot preview */}
              <div className="md:col-span-10 p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#111111]">
                      Gateway — Active Endpoints
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Real-time routing pipelines and quota allocations
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {COLUMNS.map((col) => (
                    <div
                      key={col.name}
                      className="rounded-xl bg-[#FAFBFF] border border-slate-100 p-2.5 space-y-2"
                    >
                      <p className="text-[11px] font-bold text-slate-600 px-1">
                        {col.name}
                      </p>
                      {col.cards.map((card) => (
                        <div
                          key={card.title}
                          className="rounded-lg bg-white border border-slate-100 p-2.5 shadow-2xs space-y-1.5"
                        >
                          <p className="text-[11px] font-semibold text-slate-800 leading-snug">
                            {card.title}
                          </p>
                          <span
                            className={`inline-block text-[9px] font-semibold px-1.5 py-0.5 rounded ${card.tone}`}
                          >
                            {card.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
