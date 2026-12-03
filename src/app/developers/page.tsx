"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Copy, Check, Package, Terminal, ArrowRight, Cpu } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/landing/page-hero";
import { DeveloperSection } from "@/components/landing/developer-section";

gsap.registerPlugin(ScrollTrigger);

const SDKS = [
  {
    name: "TypeScript / Node.js",
    pkg: "npm install openai",
    summary:
      "Use the official OpenAI TypeScript SDK with typed responses and Edge runtime streaming by swapping only baseURL.",
    tag: "Recommended",
  },
  {
    name: "Python SDK",
    pkg: "pip install openai",
    summary:
      "Integrate seamlessly with FastAPI, Django, LangChain, and worker queues using standard OpenAI Python bindings.",
    tag: "Async & Sync",
  },
  {
    name: "Go / REST Client",
    pkg: "go get github.com/openai/openai-go",
    summary:
      "Call /api/v1/chat/completions over HTTP/2 and HTTP/3 directly from microservices with sub-millisecond overhead.",
    tag: "HTTP/3 Ready",
  },
];

const ENDPOINTS = [
  {
    method: "POST",
    path: "/api/v1/chat/completions",
    description: "Unified OpenAI-compatible completions & SSE streaming proxy.",
  },
  {
    method: "POST",
    path: "/api/v1/gateway/simulate",
    description: "Live sandbox endpoint powering interactive prompt testing.",
  },
  {
    method: "GET",
    path: "/api/keys",
    description: "List workspace API keys, masked prefixes, and status.",
  },
  {
    method: "GET",
    path: "/api/telemetry",
    description: "Fetch workspace token utilization, latency, and quota ledger.",
  },
];

export default function DevelopersPage() {
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);
  const gridRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".sdk-card-item",
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  const copyCommand = (pkg: string) => {
    navigator.clipboard.writeText(pkg);
    setCopiedPkg(pkg);
    setTimeout(() => setCopiedPkg(null), 1800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      <Navbar />

      <main className="flex-1">
        <PageHero
          badge="Developer Documentation"
          title="Drop-in OpenAI compatibility in two lines"
          subtitle="Point your existing OpenAI, Anthropic, or Gemini client to Nexora's unified gateway for automatic failover, hard token caps, and multi-currency settlement."
          primaryCta={{ label: "Get API key", href: "/dashboard" }}
          secondaryCta={{ label: "Inspect gateway flow", href: "/platform" }}
        />

        <DeveloperSection />

        {/* SDK Quickstart Cards & API Reference */}
        <section ref={gridRef} className="py-24 bg-[#FAFBFF] border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="max-w-2xl mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600 mb-4">
                  <Package className="w-3.5 h-3.5 text-sky-600" />
                  <span>Client Libraries</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
                  Works cleanly with your existing SDK
                </h2>
                <p className="text-base text-slate-500">
                  No proprietary wrapper lock-in. Standard libraries work out of the box.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SDKS.map((sdk) => {
                  const isCopied = copiedPkg === sdk.pkg;
                  return (
                    <div
                      key={sdk.name}
                      className="sdk-card-item bg-white rounded-3xl border border-slate-200/80 p-7 flex flex-col justify-between shadow-[0_10px_35px_rgba(15,23,42,0.03)]"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
                            <Terminal className="w-4 h-4" />
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                            {sdk.tag}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900">{sdk.name}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">
                          {sdk.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => copyCommand(sdk.pkg)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F172A] text-slate-100 font-mono text-xs flex items-center justify-between hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                          <span className="truncate">{sdk.pkg}</span>
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 ml-2" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-2" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Endpoints Overview Table */}
            <div className="sdk-card-item bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-[0_14px_45px_rgba(15,23,42,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      Core REST Endpoints
                    </h3>
                    <p className="text-xs text-slate-500">
                      Authenticated using your workspace Bearer token (`nx_live_...`)
                    </p>
                  </div>
                </div>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700"
                >
                  <span>Provision API key</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {ENDPOINTS.map((ep) => (
                  <div
                    key={ep.path}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold ${
                          ep.method === "POST"
                            ? "bg-sky-50 text-sky-700 border border-sky-200"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        }`}
                      >
                        {ep.method}
                      </span>
                      <code className="text-xs sm:text-sm font-mono font-semibold text-slate-900">
                        {ep.path}
                      </code>
                    </div>
                    <span className="text-xs sm:text-sm text-slate-500">
                      {ep.description}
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
