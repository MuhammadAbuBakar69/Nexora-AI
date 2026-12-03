"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "animejs";
import { ShieldCheck, Cpu, Database, Lock, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    title: "Edge Ingress & TLS 1.3 Termination",
    icon: ShieldCheck,
    short: "Anycast BGP routes client traffic to the nearest edge PoP in <15ms.",
    details:
      "Requests from your backend or client SDK terminate at the closest edge point-of-presence using TLS 1.3 0-RTT handshakes. DDoS scrubbing and IP allowlisting execute in under 2ms.",
    meta: { latency: "1.8 ms", protocol: "HTTP/2 & HTTP/3", security: "TLS 1.3 / mTLS" },
    code: `POST /api/v1/chat/completions HTTP/2
Host: api.nexora.cloud
Authorization: Bearer nx_live_98e1...
Content-Type: application/json`,
  },
  {
    num: "02",
    title: "Token Quota Gatekeeper & Authorization",
    icon: Lock,
    short: "Validates tenant keys and real-time token balances in sub-millisecond memory.",
    details:
      "High-performance volatile caches verify the API key, inspect current monthly token burn, and enforce rate ceilings (RPM/TPM). Overdraft requests return clean 429 errors without consuming expensive upstream models.",
    meta: { latency: "0.6 ms", storage: "In-Memory Volatile", isolation: "Tenant-Isolated" },
    code: `{
  "status": "AUTHORIZED",
  "tenant_id": "org_enterprise_primary",
  "quota_remaining": 17500000,
  "rate_limit_remaining": 2490
}`,
  },
  {
    num: "03",
    title: "Semantic Vector Caching Subsystem",
    icon: Database,
    short: "Serves identical or semantically similar prompts in sub-5ms.",
    details:
      "Nexora computes prompt embeddings and evaluates your tenant's private vector cache. High-similarity queries (cosine threshold >= 0.96) return cached completions instantly, cutting upstream latency and token cost by up to 40%.",
    meta: { latency: "4.2 ms", cacheHitRate: "34.8%", costSaved: "100% on cache hit" },
    code: `// Semantic Cache Evaluation
cosine_similarity: 0.984 (> 0.96 threshold)
cache_status: "HIT"
upstream_skipped: true`,
  },
  {
    num: "04",
    title: "Frontier Upstream Dispatch & Failover",
    icon: Cpu,
    short: "Proxies requests to Gemini, Veo, Claude, or GPT with zero data retention.",
    details:
      "The gateway dispatches the payload to the designated frontier model provider. If the primary provider experiences elevated latency or outages, traffic automatically routes to an enabled fallback model with zero packet loss.",
    meta: { latency: "18 ms TTFT", providers: "Google • Anthropic • OpenAI", retention: "Zero-Data Retention" },
    code: `{
  "id": "chatcmpl_98a72e81",
  "model": "google/gemini-3.8-flash",
  "choices": [{"message": {"role": "assistant"}}],
  "usage": {"prompt_tokens": 1420, "completion_tokens": 340}
}`,
  },
];

export function ArchitectureFlowSection() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".arch-step-card",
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
      opacity: [0.4, 1],
      translateY: [10, 0],
      duration: 360,
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [activeStep]);

  const current = STEPS[activeStep];

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-[#FAFBFF] border-b border-slate-100 select-none relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(219,234,254,0.65) 0%, rgba(250,251,255,0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-2xs text-xs font-medium text-slate-600 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
            <span>Ingress to Completion</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-slate-900 leading-[1.12] mb-4">
            How requests traverse the Nexora edge mesh
          </h2>
          <p className="text-base font-medium text-slate-600 leading-[1.65]">
            Every inference call is authenticated, quota-checked, and proxied with sub-millisecond overhead and strict Zero-Data Retention.
          </p>
        </div>

        {/* 4 Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            const isSelected = activeStep === idx;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`arch-step-card p-5 text-left rounded-2xl border transition-all flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "bg-white border-sky-300 shadow-[0_12px_36px_rgba(14,165,233,0.12)] ring-1 ring-sky-200"
                    : "bg-white/80 hover:bg-white border-slate-200/80 hover:border-slate-300 hover:-translate-y-0.5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        isSelected
                          ? "bg-sky-50 text-sky-700 border border-sky-200"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      Phase {s.num}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isSelected ? "bg-sky-50 text-sky-600" : "bg-slate-50 text-slate-700"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1.5 leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {s.short}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-slate-100 mt-4 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Latency</span>
                  <span className="font-mono font-semibold text-slate-900">
                    {s.meta.latency}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Step Deep-Dive Card */}
        <div
          ref={panelRef}
          className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-[0_18px_55px_rgba(15,23,42,0.06)] relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                  Phase {current.num} Specification
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Operational
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {current.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {current.details}
              </p>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.entries(current.meta).map(([k, v]) => (
                  <div
                    key={k}
                    className="p-3.5 rounded-2xl bg-[#FAFBFF] border border-slate-100"
                  >
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium block">
                      {k}
                    </span>
                    <span className="font-semibold text-slate-900 text-xs mt-1 block">
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 text-xs text-slate-500">
                <span className="font-medium">Payload Protocol Verification</span>
                <span className="text-sky-600 font-mono font-semibold">RFC-8259 JSON</span>
              </div>

              <pre className="p-5 rounded-2xl bg-[#0F172A] text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800 flex-1 flex items-center">
                <code>{current.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
