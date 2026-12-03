"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SITE_TEXT } from "@/content/site-text";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "animejs";
import { Copy, Check, ArrowRight, Terminal } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SNIPPETS = {
  curl: {
    filename: "request.sh",
    code: `curl -X POST https://api.nexora.cloud/api/v1/chat/completions \\
  -H "Authorization: Bearer nx_live_YOUR_GATEWAY_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "google/gemini-3.8-flash",
    "messages": [
      {"role": "user", "content": "Analyze our infrastructure architecture latency metrics."}
    ],
    "temperature": 0.2
  }'`,
  },
  typescript: {
    filename: "nexora-gateway.ts",
    code: `import OpenAI from "openai";

// 100% OpenAI-SDK drop-in gateway compatibility
const nexora = new OpenAI({
  apiKey: process.env.NEXORA_API_KEY,
  baseURL: "https://api.nexora.cloud/api/v1",
});

const response = await nexora.chat.completions.create({
  model: "google/gemini-3.8-flash", // Or "google/veo-video-2", "anthropic/claude-3-5-sonnet"
  messages: [{ role: "user", content: "Analyze infrastructure latency logs." }],
});

console.log(response.choices[0].message.content);`,
  },
  python: {
    filename: "nexora_gateway.py",
    code: `import os
from openai import OpenAI

# Drop-in SDK endpoint replacement
client = OpenAI(
    api_key=os.environ.get("NEXORA_API_KEY"),
    base_url="https://api.nexora.cloud/api/v1"
)

response = client.chat.completions.create(
    model="google/gemini-3.8-flash",
    messages=[{"role": "user", "content": "Generate system architecture telemetry report."}]
)

print(response.choices[0].message.content)`,
  },
};

export function DeveloperSection() {
  const [activeLang, setActiveLang] = useState<"curl" | "typescript" | "python">("curl");
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const codeBodyRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dev-terminal-shell",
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

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !codeBodyRef.current) return;

    const anim = animate(codeBodyRef.current, {
      opacity: [0.4, 1],
      translateY: [6, 0],
      duration: 280,
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [activeLang]);

  const current = SNIPPETS[activeLang];
  const lines = current.code.split("\n");

  const handleCopy = () => {
    navigator.clipboard.writeText(current.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-[#F1F3F6] border-b border-slate-200/90 select-none relative overflow-hidden"
      style={{
        backgroundImage:
          "repeating-linear-gradient(-45deg, transparent, transparent 18px, rgba(15, 23, 42, 0.03) 18px, rgba(15, 23, 42, 0.03) 19px)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-medium text-sky-700 mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>{SITE_TEXT.developerSection.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-slate-900 leading-[1.12] mb-4">
            {SITE_TEXT.developerSection.heading}
          </h2>
          <p className="text-base font-medium text-slate-600 leading-[1.65]">
            {SITE_TEXT.developerSection.subtitle}
          </p>
        </div>

        {/* Modern Code Terminal Card */}
        <div className="dev-terminal-shell rounded-3xl border border-slate-800 bg-[#0F172A] text-slate-100 shadow-[0_24px_65px_rgba(15,23,42,0.18)] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-800 bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block" />
              </div>

              <div className="inline-flex items-center gap-1 ml-2 bg-slate-950 p-1 rounded-full border border-slate-800">
                {(["curl", "typescript", "python"] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setActiveLang(lang)}
                    className={`px-3.5 py-1 rounded-full text-xs font-medium capitalize transition-all cursor-pointer ${
                      activeLang === lang
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                {current.filename}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-200 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-semibold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy code</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 overflow-x-auto text-xs leading-relaxed font-mono flex">
            <div className="select-none text-slate-600 pr-5 border-r border-slate-800 text-right">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            <pre ref={codeBodyRef} className="pl-5 text-slate-200 overflow-x-auto w-full">
              <code>{current.code}</code>
            </pre>
          </div>

          <div className="px-6 py-3.5 bg-slate-900/70 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>TLS 1.3 0-RTT • Hard Cost Cap Enforced • Sub-20ms TTFT</span>
            </div>
            <Link
              href="/dashboard"
              className="text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors"
            >
              <span>Generate API key in dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
