"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "animejs";
import {
  FileText,
  Download,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Globe2,
  BookOpen,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/landing/page-hero";

gsap.registerPlugin(ScrollTrigger);

const WHITEPAPERS = [
  {
    id: "zdr-whitepaper",
    category: "Security Architecture",
    icon: ShieldCheck,
    readTime: "8 min read",
    updated: "November 2026",
    title: "Zero-Data Retention (ZDR) Enclave Specification",
    summary:
      "How Nexora guarantees prompts and completions stream exclusively through volatile edge RAM without touching disk or upstream training pipelines.",
    keyPoints: [
      "TLS 1.3 with Perfect Forward Secrecy across 32 edge PoPs",
      "Volatile-memory-only payload lifecycle with zero disk spillover",
      "Cryptographic admin audit trails with SOC2 & HIPAA alignment",
    ],
  },
  {
    id: "token-optimization",
    category: "Performance Engineering",
    icon: Zap,
    readTime: "6 min read",
    updated: "November 2026",
    title: "Semantic Vector Caching & Cost Governance Benchmarks",
    summary:
      "Benchmarking edge vector similarity caching at cosine threshold >= 0.96 to trim recurring LLM costs by 34%–40% at under 5ms latency.",
    keyPoints: [
      "Per-tenant encrypted vector namespaces isolated by key prefix",
      "Sub-5ms warm retrieval versus 450ms–1,800ms upstream inference",
      "Configurable TTL eviction and deterministic bypass headers",
    ],
  },
  {
    id: "multi-provider-failover",
    category: "Reliability & Topology",
    icon: Globe2,
    readTime: "7 min read",
    updated: "October 2026",
    title: "Deterministic Multi-Provider Anycast Failover",
    summary:
      "Inside Nexora's 12ms circuit breaker that automatically shifts traffic across Gemini, Anthropic, and OpenAI during upstream degradation.",
    keyPoints: [
      "Continuous synthetic health probes across iad, pdx, fra, and sin",
      "Zero-packet-drop SSE stream continuity and exponential jitter backoff",
      "Financial SLA backing up to 99.99% gateway availability",
    ],
  },
];

export default function ResourcesPage() {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string>("zdr-whitepaper");
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".resource-card-item",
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
    if (prefersReduced || !detailRef.current) return;

    const anim = animate(detailRef.current, {
      opacity: [0.45, 1],
      translateY: [8, 0],
      duration: 300,
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [expandedId]);

  const handleDownloadBrief = (paper: (typeof WHITEPAPERS)[number]) => {
    const markdownBrief = [
      `# ${paper.title}`,
      `Category: ${paper.category} | Updated: ${paper.updated} | ${paper.readTime}`,
      "",
      paper.summary,
      "",
      "## Key Engineering Takeaways",
      ...paper.keyPoints.map((pt) => `- ${pt}`),
      "",
      "Published by Nexora AI Edge Infrastructure",
    ].join("\n");

    const blob = new Blob([markdownBrief], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${paper.id}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadedId(paper.id);
    setExpandedId(paper.id);
    setTimeout(() => setDownloadedId(null), 3000);
  };

  const activePaper =
    WHITEPAPERS.find((w) => w.id === expandedId) || WHITEPAPERS[0];

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      <Navbar />

      <main className="flex-1">
        <PageHero
          badge="Engineering Briefs"
          title="Architecture reports & reliability benchmarks"
          subtitle="Read or download technical specifications covering Nexora's Zero-Data Retention enclave model, semantic caching benchmarks, and multi-provider Anycast failover."
          primaryCta={{ label: "Explore platform", href: "/platform" }}
          secondaryCta={{ label: "Open API docs", href: "/developers" }}
        />

        <section ref={sectionRef} className="py-24 bg-[#FAFBFF] border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHITEPAPERS.map((paper) => {
                const Icon = paper.icon;
                const isSelected = expandedId === paper.id;
                const isDownloaded = downloadedId === paper.id;

                return (
                  <div
                    key={paper.id}
                    className={`resource-card-item rounded-3xl border p-7 flex flex-col justify-between transition-all ${
                      isSelected
                        ? "bg-white border-sky-300 shadow-[0_16px_45px_rgba(14,165,233,0.1)] ring-1 ring-sky-200"
                        : "bg-white border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.03)] hover:border-slate-300"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-2xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-medium text-slate-400">
                          {paper.readTime}
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-sky-700">
                        {paper.category}
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 leading-snug">
                        {paper.title}
                      </h3>

                      <p className="text-sm text-slate-500 leading-relaxed">
                        {paper.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedId(paper.id)}
                        className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Read brief</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadBrief(paper)}
                        className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                      >
                        {isDownloaded ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Saved .md</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Reader Panel */}
            <div
              ref={detailRef}
              className="resource-card-item bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-10 shadow-[0_18px_50px_rgba(15,23,42,0.05)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-sky-700 block">
                      {activePaper.category} • {activePaper.updated}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">
                      {activePaper.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownloadBrief(activePaper)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Markdown Brief</span>
                </button>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {activePaper.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activePaper.keyPoints.map((pt) => (
                  <div
                    key={pt}
                    className="rounded-2xl bg-[#FAFBFF] border border-slate-200/75 p-4 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {pt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
