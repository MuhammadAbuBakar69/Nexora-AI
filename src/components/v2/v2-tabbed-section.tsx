"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, stagger } from "animejs";
import { Clock, Layers, Shield } from "lucide-react";

const TABS = [
  {
    id: "tracking",
    label: "Tracking",
    icon: Layers,
    heading: "Simplify AI monitoring for modern teams",
    desc: "Break down model requests into trackable endpoints, monitor TTFT latency in real time, and keep your team aligned.",
    cards: [
      {
        initials: "LP",
        bg: "bg-sky-600",
        title: "Sara Malik verified Gemini 3.8 trace",
        meta: "2 min ago • US-WEST-01 PoP",
        reply: "Awesome! Latency dropped 40%",
        chip: null,
      },
      {
        initials: "AK",
        bg: "bg-emerald-600",
        title: "Asad Khan added scoped prod key",
        meta: "6 min ago • 2,500 RPM cap",
        reply: null,
        chip: "TLS 1.3",
      },
      {
        initials: "SW",
        bg: "bg-slate-800",
        title: "Bilal Ahmed updated fallback rule",
        meta: "14 min ago • Zero packet drop",
        reply: null,
        chip: "ACTIVE",
      },
    ],
  },
  {
    id: "quotas",
    label: "Quotas",
    icon: Clock,
    heading: "Prevent runaway token overages automatically",
    desc: "Enforce hard monthly workspace allowances and rate limits per key with instant HTTP 429 guardrails.",
    cards: [
      {
        initials: "GX",
        bg: "bg-[#0284C7]",
        title: "Growth Pool 75M tokens active",
        meta: "14.2M used • Zero overdraft guard",
        reply: "All team keys healthy & within cap",
        chip: null,
      },
      {
        initials: "SP",
        bg: "bg-[#02AAB0]",
        title: "Safepay 3DS top-up settled",
        meta: "Rs69,720 PKR • Webhook verified",
        reply: null,
        chip: "PAID",
      },
      {
        initials: "NX",
        bg: "bg-slate-800",
        title: "80% soft usage alert armed",
        meta: "Workspace notification active",
        reply: null,
        chip: "GUARD",
      },
    ],
  },
  {
    id: "visibility",
    label: "Visibility",
    icon: Shield,
    heading: "Complete observability with zero retention",
    desc: "Inspect token splits, HTTP status codes, and latency across every provider while payloads stay strictly in memory.",
    cards: [
      {
        initials: "ZR",
        bg: "bg-emerald-600",
        title: "Zero-Data Retention active on all endpoints",
        meta: "0 bytes persisted to disk",
        reply: "SOC2 & HIPAA compliant stream verified",
        chip: null,
      },
      {
        initials: "DB",
        bg: "bg-sky-700",
        title: "Postgres RLS row policy enforced",
        meta: "Strict tenant isolation enabled",
        reply: null,
        chip: "RLS",
      },
      {
        initials: "AU",
        bg: "bg-slate-900",
        title: "Key creation signed in audit log",
        meta: "Append-only security record",
        reply: null,
        chip: "LOGGED",
      },
    ],
  },
] as const;

export function V2TabbedSection() {
  const [activeId, setActiveId] = useState<(typeof TABS)[number]["id"]>("tracking");
  const stackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !stackRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = stackRef.current.querySelectorAll(".v2-tab-card");
    if (!nodes.length) return;

    const anim = animate(nodes, {
      translateY: [10, 0],
      opacity: [0.55, 1],
      delay: stagger(65),
      duration: 380,
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [activeId]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TABS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TABS.length - 1;
    else return;

    e.preventDefault();
    const targetTab = TABS[nextIdx];
    setActiveId(targetTab.id);
    const btn = tabRefs.current[nextIdx];
    btn?.focus();
    btn?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const activeTab = TABS.find((t) => t.id === activeId) || TABS[0];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-[2.375rem] font-extrabold tracking-[-0.03em] text-[#111111] leading-[1.15]">
            Manage workloads faster
            <br />
            with your team
          </h2>
          <p className="mt-3.5 text-base font-medium text-slate-600 leading-[1.65]">
            Route traffic, stay on top of quotas, and scale across models with a fast gateway built for production teams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Accessible Single-Row Underline Tabs + Tabpanel */}
          <div className="lg:col-span-6">
            <div
              role="tablist"
              aria-label="Gateway workflow perspectives"
              className="flex items-center gap-6 border-b border-slate-200 mb-7 flex-nowrap overflow-x-auto"
            >
              {TABS.map((tab, idx) => {
                const Icon = tab.icon;
                const isSelected = activeId === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`v2-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveId(tab.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`relative shrink-0 inline-flex items-center gap-2 pb-3 text-xs sm:text-[13px] cursor-pointer transition-colors ${
                      isSelected
                        ? "text-[#111111] font-semibold"
                        : "text-slate-400 hover:text-slate-700 font-medium"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {/* Non-color structural border underline per WCAG 1.4.1 & tabs guide */}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 border-b-2 border-[#111111]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {TABS.map((tab) => {
              const isSelected = activeId === tab.id;
              return (
                <div
                  key={tab.id}
                  role="tabpanel"
                  aria-labelledby={`v2-tab-${tab.id}`}
                  hidden={!isSelected}
                >
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold tracking-tight text-[#111111] leading-snug">
                      {tab.heading}
                    </h3>
                    <p className="text-sm sm:text-[0.9375rem] font-medium text-slate-600 leading-relaxed max-w-md">
                      {tab.desc}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <Link
                        href="/signup"
                        className="rounded-lg bg-[#111111] hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 transition-colors"
                      >
                        Get started free
                      </Link>
                      <Link
                        href="/dashboard"
                        className="rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold px-4 py-2.5 transition-colors"
                      >
                        Open console
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Stacked Event Notification Container */}
          <div className="lg:col-span-6">
            <div
              ref={stackRef}
              className="rounded-3xl border border-slate-100 bg-[radial-gradient(circle_at_55%_40%,rgba(219,234,254,0.8),rgba(248,250,255,0.95)_75%)] p-5 sm:p-7 space-y-3 shadow-[0_12px_36px_rgba(15,23,42,0.04)]"
            >
              {activeTab.cards.map((card, i) => (
                <div
                  key={`${activeId}-${i}`}
                  className="v2-tab-card rounded-2xl bg-white border border-slate-100 p-4 shadow-[0_8px_22px_rgba(15,23,42,0.05)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-full ${card.bg} text-white text-[11px] font-bold flex items-center justify-center shrink-0`}
                      >
                        {card.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          {card.title}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate mt-0.5">
                          {card.meta}
                        </p>
                        {card.reply && (
                          <div className="mt-2 inline-block rounded-lg bg-slate-50 border border-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                            {card.reply}
                          </div>
                        )}
                      </div>
                    </div>
                    {card.chip && (
                      <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                        {card.chip}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
