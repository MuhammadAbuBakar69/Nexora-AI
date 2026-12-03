"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "animejs";
import {
  Cpu,
  ShieldCheck,
  Database,
  Layers,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/landing/page-hero";
import { ArchitectureFlowSection } from "@/components/landing/architecture-flow";
import { EdgeTopologySection } from "@/components/landing/edge-topology";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    id: "routing",
    label: "Multi-Provider Routing",
    icon: Cpu,
    headline: "Deterministic routing with instant cross-cloud failover",
    summary:
      "Route traffic across Google Gemini, Anthropic Claude, and OpenAI using latency-aware Anycast weighting. When an upstream provider degrades, Nexora reroutes in under 12ms with zero dropped streams.",
    metrics: [
      { label: "Failover Switchover", value: "< 12 ms" },
      { label: "Unified Endpoint", value: "/api/v1/chat/completions" },
      { label: "Streaming Support", value: "SSE / HTTP/3" },
    ],
    bullets: [
      "Automatic circuit-breaking on upstream 429 or 5xx spikes",
      "Drop-in OpenAI SDK compatibility with zero client rewrites",
      "Model alias mapping so you can upgrade weights without redeploys",
    ],
  },
  {
    id: "quotas",
    label: "Tenant Token Quotas",
    icon: Layers,
    headline: "Hard budget caps and isolated RPM ceilings per key",
    summary:
      "Prevent runaway inference bills before they happen. Enforce exact monthly token allowances, per-minute rate ceilings, and automatic Safepay/SadaPay top-up triggers per customer workspace.",
    metrics: [
      { label: "Quota Check Overhead", value: "0.6 ms" },
      { label: "Ceiling Granularity", value: "Per-Key / Per-Tenant" },
      { label: "Currency Ledger", value: "USD & PKR" },
    ],
    bullets: [
      "Atomic token debiting synced across all 32 edge regions",
      "Real-time webhook alerts at 75%, 90%, and 100% consumption",
      "Cryptographic key scoping restricted to approved model families",
    ],
  },
  {
    id: "caching",
    label: "Semantic Vector Cache",
    icon: Database,
    headline: "Cut upstream token spend up to 40% with sub-5ms hits",
    summary:
      "Nexora computes lightweight prompt embeddings at the edge and resolves high-similarity queries directly from an encrypted, tenant-isolated vector store before invoking expensive models.",
    metrics: [
      { label: "Cache Hit Latency", value: "4.2 ms" },
      { label: "Similarity Threshold", value: ">= 0.96 cosine" },
      { label: "Avg Cost Reduction", value: "34% – 40%" },
    ],
    bullets: [
      "Per-tenant encrypted namespace isolation with configurable TTLs",
      "Deterministic bypass header for uncached realtime tool calls",
      "Live cache hit ratio telemetry surfaced in the console",
    ],
  },
  {
    id: "storage",
    label: "Zero-Data Retention",
    icon: ShieldCheck,
    headline: "Strict volatile memory streaming for sensitive workloads",
    summary:
      "Prompts and generated tokens never touch persistent disk storage. Metadata ledgers record only anonymized token counts and latency timings needed for billing and compliance audits.",
    metrics: [
      { label: "Payload Disk Storage", value: "0 bytes" },
      { label: "Transport Security", value: "TLS 1.3 + PFS" },
      { label: "Compliance Ready", value: "SOC2 & HIPAA" },
    ],
    bullets: [
      "Volatile RAM-only request streaming from ingress to egress",
      "PII redaction pipeline filters before upstream dispatch",
      "Customer-managed key (CMEK) support for encrypted cache objects",
    ],
  },
];

export default function PlatformPage() {
  const [activeTab, setActiveTab] = useState("routing");
  const panelRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".platform-reveal",
        { opacity: 0.92, y: 18 },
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

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !panelRef.current) return;

    const anim = animate(panelRef.current, {
      opacity: [0.45, 1],
      translateY: [10, 0],
      duration: 320,
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [activeTab]);

  const current = PILLARS.find((p) => p.id === activeTab) || PILLARS[0];
  const ActiveIcon = current.icon;

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      <Navbar />

      <main className="flex-1">
        <PageHero
          badge="Unified AI Gateway"
          title="Smart routing & infrastructure built for scale"
          subtitle="Deterministic multi-provider routing, edge quota enforcement, semantic vector caching, and Zero-Data Retention across 32 Anycast PoPs."
          primaryCta={{ label: "Get started free", href: "/signup" }}
          secondaryCta={{ label: "Open console", href: "/dashboard" }}
        />

        {/* Core Platform Capabilities Interactive Section */}
        <section
          ref={sectionRef}
          className="py-24 bg-white border-b border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="platform-reveal text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
                Explore the gateway core subsystems
              </h2>
              <p className="text-base text-slate-500 leading-relaxed">
                Every request passes through four hardened infrastructure layers built for low latency and strict cost predictability.
              </p>
            </div>

            {/* Pill Switcher */}
            <div className="platform-reveal flex flex-wrap items-center justify-center gap-2 mb-10">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isSelected = activeTab === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveTab(pillar.id)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      isSelected
                        ? "bg-slate-900 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{pillar.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Card */}
            <div
              ref={panelRef}
              className="platform-reveal rounded-3xl bg-[#FAFBFF] border border-slate-200/80 p-6 sm:p-10 shadow-[0_18px_50px_rgba(15,23,42,0.05)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-700">
                    <ActiveIcon className="w-3.5 h-3.5" />
                    <span>{current.label}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug">
                    {current.headline}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {current.summary}
                  </p>

                  <ul className="space-y-3 pt-2">
                    {current.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
                  {current.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl bg-white border border-slate-200/75 p-5 flex items-center justify-between shadow-2xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                          <Zap className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-medium text-slate-500">
                          {metric.label}
                        </span>
                      </div>
                      <span className="text-sm font-bold font-mono text-slate-900">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ArchitectureFlowSection />
        <EdgeTopologySection />
      </main>

      <Footer />
    </div>
  );
}
