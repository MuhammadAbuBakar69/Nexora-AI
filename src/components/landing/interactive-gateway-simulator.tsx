"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, Check, RotateCw, Copy, Sparkles } from "lucide-react";
import { SITE_TEXT } from "@/content/site-text";

export function InteractiveGatewaySimulator() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedModel, setSelectedModel] = useState("google/gemini-3.8-flash");
  const [promptType, setPromptType] = useState<"analysis" | "video" | "code">("analysis");
  const [status, setStatus] = useState<"idle" | "loading" | "complete">("idle");
  const [copiedPayload, setCopiedPayload] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".sim-card-reveal",
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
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

  const prompts = {
    analysis: {
      label: "Multimodal Risk Analysis",
      prompt: "Analyze multi-region infrastructure latency logs and detect anomaly signatures.",
      response:
        "Analysis complete: Zero high-risk anomalies detected. Cross-referenced with historical cluster metrics in 18ms. Volatile memory scrubbed in compliance with Zero Data Retention standards.",
      tokens: { prompt: 148, completion: 42, total: 190 },
      latency: "18 ms",
      cost: "$0.00002",
      savings: "42%",
    },
    video: {
      label: "Google Veo Video Prompt",
      prompt: "Generate 1080p architectural isometric wireframe simulation with volumetric lighting.",
      response:
        "Video inference complete: 1080p @ 60fps render generated across 12 active compute seconds. Frame-accurate physical continuity verified.",
      tokens: { prompt: 85, completion: 0, total: 85 },
      latency: "45 ms (queue)",
      cost: "$1.80000 (12s @ $0.15/s)",
      savings: "N/A",
    },
    code: {
      label: "Structured Schema Generation",
      prompt: "Generate typed TypeScript schema with runtime Zod verification for token quota ledger.",
      response:
        '{\n  "status": "APPROVED",\n  "tenant_id": "org_enterprise_primary",\n  "quota_remaining": 17500000,\n  "audit_hash": "sha256:d8a93e82b7c4..."\n}',
      tokens: { prompt: 95, completion: 64, total: 159 },
      latency: "34 ms",
      cost: "$0.00045",
      savings: "65%",
    },
  };

  const current = prompts[promptType];

  const handleExecute = () => {
    setStatus("loading");
    setTimeout(() => {
      setStatus("complete");
    }, 700);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(current.prompt);
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="sandbox"
      className="py-20 sm:py-24 bg-white border-b border-slate-200/80 font-sans relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,rgba(186,230,253,0.55),transparent_68%)]"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-medium text-slate-600 shadow-2xs mb-4">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>{SITE_TEXT.simulator.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight">
            {SITE_TEXT.simulator.heading}
          </h2>
          <p className="mt-3.5 text-base font-medium text-slate-600 leading-[1.65]">
            {SITE_TEXT.simulator.subtitle}
          </p>
        </div>

        {/* Rounded Modern Terminal Card */}
        <div className="sim-card-reveal rounded-3xl border border-slate-800 bg-[#0F172A] text-slate-100 shadow-[0_28px_65px_-20px_rgba(15,23,42,0.35)] overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/90 flex flex-wrap items-center justify-between text-xs gap-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
              <span className="text-xs text-slate-400 font-mono ml-2 hidden sm:inline">
                nx-proxy-gateway // runtime-simulator
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span>HTTP/3 (QUIC)</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">Zero-Data Retention: ON</span>
            </div>
          </div>

          {/* Controls */}
          <div className="p-6 border-b border-slate-800 bg-slate-900/50 grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
            <div className="md:col-span-5 space-y-1.5">
              <label className="text-[11px] font-medium text-slate-400 block">
                Target Model Route
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full rounded-xl bg-slate-800/90 border border-slate-700 px-3.5 py-2.5 text-xs text-white font-medium focus:outline-none focus:border-sky-400"
              >
                <option value="google/gemini-3.8-flash">google/gemini-3.8-flash (Fastest LLM)</option>
                <option value="google/veo-video-2">google/veo-video-2 (Generative Video)</option>
                <option value="anthropic/claude-3-5-sonnet">anthropic/claude-3-5-sonnet (Code &amp; Reasoning)</option>
                <option value="openai/gpt-4o">openai/gpt-4o (Multimodal)</option>
              </select>
            </div>

            <div className="md:col-span-4 space-y-1.5">
              <label className="text-[11px] font-medium text-slate-400 block">
                Payload Modality
              </label>
              <div className="flex gap-1.5 rounded-xl bg-slate-800/80 p-1 border border-slate-700">
                {(["analysis", "video", "code"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setPromptType(t);
                      setStatus("idle");
                    }}
                    className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold capitalize transition-all cursor-pointer ${
                      promptType === t
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 flex items-end">
              <button
                type="button"
                onClick={handleExecute}
                disabled={status === "loading"}
                className="w-full rounded-full bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs h-10 px-5 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "loading" ? (
                  <RotateCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
                <span>Run Payload</span>
              </button>
            </div>
          </div>

          {/* Output Panels */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400">
                  Request Payload
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  {copiedPayload ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedPayload ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <div className="rounded-2xl p-4 bg-slate-900/80 border border-slate-800 text-xs leading-relaxed text-sky-200 font-mono min-h-[115px]">
                {current.prompt}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400">
                  Gateway Response Stream
                </span>
                {status === "complete" && (
                  <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950/90 px-2.5 py-0.5 rounded-full border border-emerald-800">
                    200 OK • {current.latency}
                  </span>
                )}
              </div>

              <div className="rounded-2xl p-4 bg-slate-900/80 border border-slate-800 text-xs text-slate-200 min-h-[115px] flex items-center">
                {status === "idle" && (
                  <span className="text-slate-500">
                    Standing by. Click &quot;Run Payload&quot; to test real-time proxying.
                  </span>
                )}
                {status === "loading" && (
                  <span className="text-sky-300 flex items-center gap-2 font-mono">
                    <RotateCw className="w-3.5 h-3.5 animate-spin" />
                    Proxying request to {selectedModel}...
                  </span>
                )}
                {status === "complete" && (
                  <pre className="font-mono text-emerald-300 leading-relaxed whitespace-pre-wrap">
                    {current.response}
                  </pre>
                )}
              </div>
            </div>
          </div>

          <div className="px-6 py-3 bg-slate-950/70 border-t border-slate-800 flex flex-wrap items-center justify-between text-[11px] text-slate-400">
            <div className="flex items-center gap-4">
              <span>
                Tokens: <strong className="text-white">{current.tokens.total}</strong>
              </span>
              <span>
                Est. Cost: <strong className="text-white">{current.cost}</strong>
              </span>
              <span>
                Cache Savings: <strong className="text-emerald-400">{current.savings}</strong>
              </span>
            </div>
            <span>
              Enclave: <strong className="text-emerald-400">Zero-Retention Isolated</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
