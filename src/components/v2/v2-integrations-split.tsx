"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ROWS = [
  {
    name: "Google Gemini & Veo",
    desc: "Stream low-latency text, structured JSON, and video inference seamlessly across every workspace.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 2C12.8 7.6 16.4 11.2 22 12C16.4 12.8 12.8 16.4 12 22C11.2 16.4 7.6 12.8 2 12C7.6 11.2 11.2 7.6 12 2Z" fill="#0EA5E9" />
      </svg>
    ),
  },
  {
    name: "OpenAI & Anthropic",
    desc: "Organize GPT-4o and Claude endpoints, unify rate limits, and govern usage from one console.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-slate-900" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M9 16V8l6 8V8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Safepay & SadaPay",
    desc: "Collect payments reliably in USD or PKR with webhook-verified instant quota provisioning.",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#02AAB0]" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5l2.5 2.5L16 9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const AVATARS = [
  { label: "AB", bg: "bg-sky-600" },
  { label: "AK", bg: "bg-emerald-600" },
  { label: "SM", bg: "bg-slate-800" },
  { label: "BA", bg: "bg-[#02AAB0]" },
  { label: "HN", bg: "bg-amber-600" },
];

export function V2IntegrationsSplit() {
  const rowsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !rowsRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".v2-int-row",
        { opacity: 0.92, x: 14 },
        {
          opacity: 1,
          x: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: rowsRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, rowsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-[2.25rem] font-extrabold tracking-[-0.03em] text-[#111111] leading-[1.15]">
              Organize work and boost
              <br />
              team productivity
            </h2>
            <p className="text-base font-medium text-slate-600 leading-[1.65] max-w-sm">
              From quick prototypes to complex multi-model traffic, keep every provider key and team quota moving forward.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Link
                href="/signup"
                className="rounded-lg bg-[#111111] hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 transition-colors"
              >
                Get started free
              </Link>
              <Link
                href="/developers"
                className="rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold px-4 py-2.5 transition-colors"
              >
                View SDK docs
              </Link>
            </div>
          </div>

          {/* Compact team avatar cluster matching bottom-left of Section 6 in reference */}
          <div className="pt-2 space-y-2">
            <div className="flex -space-x-2">
              {AVATARS.map((av) => (
                <div
                  key={av.label}
                  className={`w-7 h-7 rounded-full ${av.bg} text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white`}
                >
                  {av.label}
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed max-w-xs">
              Loved by engineering teams shipping unified AI gateways cleanly without billing surprises.
            </p>
          </div>
        </div>

        <div ref={rowsRef} className="lg:col-span-7 divide-y divide-slate-100">
          {ROWS.map((row) => (
            <div key={row.name} className="v2-int-row py-6 first:pt-1 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                {row.icon}
              </div>
              <div>
                <h3 className="text-[0.9375rem] sm:text-base font-bold text-[#111111]">
                  {row.name}
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed max-w-md">
                  {row.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
