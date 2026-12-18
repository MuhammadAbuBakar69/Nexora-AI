"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2, Globe2, Shield, Sparkles } from "lucide-react";
import { SITE_TEXT } from "@/content/site-text";
import { GsapSplitText } from "@/components/animations/gsap-split-text";

const EDGE_NODES = [
  { region: "US-East • Virginia", code: "iad-01", ttft: "14 ms", status: "Optimal" },
  { region: "US-West • Oregon", code: "pdx-02", ttft: "18 ms", status: "Optimal" },
  { region: "EU-Central • Frankfurt", code: "fra-01", ttft: "19 ms", status: "Optimal" },
  { region: "AP-East • Singapore", code: "sin-01", ttft: "24 ms", status: "Optimal" },
];

export function EdgeParallaxSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const layerARef = useRef<HTMLDivElement>(null);
  const layerBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !wrapperRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const supportsViewTimeline = CSS.supports(
      "(animation-timeline: view()) and (animation-range: entry)"
    );
    if (supportsViewTimeline) return;

    const wrapper = wrapperRef.current;
    const layers = [
      { el: layerARef.current, from: 26, to: -14 },
      { el: layerBRef.current, from: 42, to: -26 },
    ];

    const onScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      layers.forEach(({ el, from, to }) => {
        if (!el) return;
        const y = from + (to - from) * progress;
        el.style.transform = `translateY(${y.toFixed(1)}px)`;
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          window.addEventListener("scroll", onScroll, { passive: true });
          onScroll();
        } else {
          window.removeEventListener("scroll", onScroll);
        }
      },
      { threshold: 0 }
    );

    observer.observe(wrapper);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="relative py-20 sm:py-28 bg-transparent border-b border-slate-200/80 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md border border-sky-200/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-sky-700 shadow-2xs">
            <Globe2 className="w-3.5 h-3.5" />
            <span>{SITE_TEXT.edgeParallax.eyebrow}</span>
          </div>

          <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-slate-200/90 p-6 sm:p-7 shadow-[0_18px_46px_rgba(15,23,42,0.06)] space-y-5">
            <div>
              <GsapSplitText
                lines={[
                  SITE_TEXT.edgeParallax.headingLine1,
                  SITE_TEXT.edgeParallax.headingLine2,
                ]}
                className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight"
              />

              <p className="mt-3 text-base font-medium text-slate-600 leading-[1.65] max-w-lg">
                {SITE_TEXT.edgeParallax.subtitle}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-[#FAFBFF] divide-y divide-slate-200/80 overflow-hidden">
              {EDGE_NODES.map((node) => (
                <div
                  key={node.code}
                  className="px-4 py-3 flex items-center justify-between text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-semibold text-slate-800">{node.region}</span>
                    <span className="hidden sm:inline font-mono text-[11px] text-slate-500">
                      {node.code}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-slate-900 bg-white border border-slate-200/80 px-2.5 py-0.5 rounded-full">
                    {node.ttft}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Minimal Two-Layer Scroll Parallax Depth Stack */}
        <div className="lg:col-span-6">
          <div
            ref={wrapperRef}
            className="nexora-parallax-wrapper relative rounded-3xl border border-slate-200/90 bg-[radial-gradient(circle_at_50%_40%,rgba(219,234,254,0.8),rgba(248,250,252,0.97)_75%)] p-6 sm:p-10 min-h-[340px] flex flex-col justify-center gap-5 shadow-[0_20px_50px_rgba(15,23,42,0.07)] overflow-clip"
          >
            <div
              ref={layerARef}
              style={
                {
                  "--parallax-from": "26px",
                  "--parallax-to": "-14px",
                } as React.CSSProperties
              }
              className="nexora-parallax-layer rounded-2xl bg-white border border-slate-200/80 p-5 shadow-[0_14px_38px_rgba(15,23,42,0.06)]"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-900">
                  Direct Interconnect SLA
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  99.99% Backed
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Zero-copy proxy peering directly into Google Cloud, OpenAI, and Anthropic ingress endpoints.
              </p>
            </div>

            <div
              ref={layerBRef}
              style={
                {
                  "--parallax-from": "42px",
                  "--parallax-to": "-26px",
                } as React.CSSProperties
              }
              className="nexora-parallax-layer sm:ml-10 rounded-2xl bg-white/95 border border-slate-200/80 p-5 shadow-[0_16px_42px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Zero-Data Retention Mode
                    </p>
                    <p className="text-[11px] text-slate-500">
                      0 bytes written to disk • Volatile edge RAM
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-semibold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                  SOC2
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const RAIL_ONE = [
  "google/gemini-3.8-flash",
  "google/veo-video-2",
  "openai/gpt-4o",
  "anthropic/claude-3-5-sonnet",
  "meta-llama/llama-3.3-70b",
  "google/gemini-3.8-pro",
];

const RAIL_TWO = [
  "Zero-Data Retention",
  "SHA-256 Key Hashing",
  "Postgres RLS Isolation",
  "Safepay 3DS Cards",
  "SadaPay & Raast PKR",
  "PayFast 1Link Checkout",
];

const FRONTIER_CATALOG = [
  {
    provider: "Google AI",
    model: "Gemini 3.8 Flash",
    slug: "google/gemini-3.8-flash",
    spec: "1M context • 18ms edge TTFT",
    tag: "Recommended",
    metric: "18ms TTFT",
    featured: true,
  },
  {
    provider: "Google DeepMind",
    model: "Veo Video 2.0",
    slug: "google/veo-video-2",
    spec: "1080p generative • $0.15/sec",
    tag: "Multimodal",
    metric: "1080p • 60fps",
    featured: false,
  },
  {
    provider: "OpenAI",
    model: "GPT-4o",
    slug: "openai/gpt-4o",
    spec: "Structured JSON • 26ms TTFT",
    tag: "Drop-in",
    metric: "26ms TTFT",
    featured: false,
  },
  {
    provider: "Anthropic",
    model: "Claude 3.5 Sonnet",
    slug: "anthropic/claude-3-5-sonnet",
    spec: "200k context • Code & reasoning",
    tag: "Reasoning",
    metric: "200K Ctx",
    featured: false,
  },
];

export function ModelVelocityRailSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRailRef = useRef<HTMLDivElement>(null);
  const bottomRailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (topRailRef.current) {
        gsap.fromTo(
          topRailRef.current,
          { xPercent: 3 },
          {
            xPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }
      if (bottomRailRef.current) {
        gsap.fromTo(
          bottomRailRef.current,
          { xPercent: -4 },
          {
            xPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-24 bg-transparent border-b border-slate-200/80 overflow-hidden"
    >
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Outer Frosted Showcase Card matching Sections 3–16 */}
            <div className="rounded-3xl border border-slate-200/95 bg-white/95 backdrop-blur-md p-6 sm:p-8 lg:p-10 shadow-[0_22px_55px_rgba(15,23,42,0.07)] ring-1 ring-slate-900/[0.03]">
              {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-slate-200/80">
                  <div className="max-w-2xl">
                      <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-sky-700 shadow-2xs mb-4">
                        <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                        <span>{SITE_TEXT.modelCatalog.eyebrow}</span>
                      </div>

                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.2]">
                          {SITE_TEXT.modelCatalog.heading ===
                            "One unified schema across every frontier model" ? (
                            <>
                              One unified schema across{" "}
                                <span className="inline-block sm:whitespace-nowrap rounded-xl bg-sky-50 border border-sky-200/90 px-2.5 py-0.5 text-[#2557F5]">
                                  every frontier model
                                </span>
                              </>
                              ) : (
                              SITE_TEXT.modelCatalog.heading
                )}
                            </h2>

                            <p className="mt-3.5 text-sm sm:text-base font-medium text-slate-600 leading-relaxed max-w-xl">
                              Switch seamlessly between Gemini, Veo, GPT-4o, and Claude through a single OpenAI-compatible gateway endpoint with sub-20ms Anycast failover.
                            </p>
                          </div>

                          <Link
                            href="/dashboard/models"
                            className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-xs transition-all hover:-translate-y-0.5 self-start md:self-auto shrink-0"
                          >
                            <span>{SITE_TEXT.modelCatalog.ctaLabel}</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>

                        {/* Highlighted 4-Card Frontier Catalog Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
                            {FRONTIER_CATALOG.map((item) => (
                              <div
                                key={item.slug}
                                className={`group relative rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 overflow-hidden ${item.featured
                                      ? "bg-[radial-gradient(circle_at_50%_0%,rgba(219,234,254,0.65),#ffffff_60%)] border-2 border-sky-300 ring-1 ring-sky-200/70 shadow-[0_18px_46px_rgba(37,87,245,0.1)] hover:-translate-y-0.5"
                                      : "bg-white border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.04)] hover:border-sky-200 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(15,23,42,0.07)]"
                                  }`}
                              >
                                {/* Top highlight strip */}
                                <div
                                  aria-hidden="true"
                                  className={`absolute inset-x-0 top-0 h-1 ${item.featured
                                        ? "bg-gradient-to-r from-[#2557F5] via-sky-500 to-[#02AAB0]"
                                        : "bg-gradient-to-r from-slate-200 via-sky-200 to-slate-200 opacity-75 group-hover:opacity-100 transition-opacity"
                                    }`}
                                />

                                <div className="pt-1">
                                  <div className="flex items-center justify-between gap-2 mb-3.5 min-h-[24px]">
                                    <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 whitespace-nowrap truncate min-w-0">
                                      {item.provider}
                                    </span>
                                    <span
                                      className={`shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap ${item.featured
                                            ? "bg-[#2557F5] text-white shadow-2xs"
                                            : "bg-sky-50 text-sky-700 border border-sky-200"
                                        }`}
                                    >
                                      {item.featured && <Sparkles className="w-2.5 h-2.5" />}
                                      {item.tag}
                                    </span>
                                  </div>

                                  <h3 className="text-lg font-extrabold tracking-tight text-slate-900 mb-1.5">
                                    {item.model}
                                  </h3>
                                  <p className="text-xs font-medium text-slate-600 leading-relaxed">
                                    {item.spec}
                                  </p>

                                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-slate-50 border border-slate-200/90 px-2 py-0.5 text-[10px] font-mono font-semibold text-slate-700">
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                      <span>{item.metric}</span>
                                    </div>
                                  </div>

                                      <div className="mt-5 pt-3 border-t border-slate-100">
                                        <code className="block rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700 px-2.5 py-1.5 text-[10.5px] tracking-tight font-mono whitespace-nowrap truncate">
                                          {item.slug}
                                        </code>
                                      </div>
                                  </div>
            ))}
                                </div>

                                {/* Opposing Scroll-Scrubbed Capability Rails with Soft Edge Fade */}
                                <div
                                  className="rounded-2xl border border-slate-200/80 bg-[radial-gradient(circle_at_50%_50%,rgba(219,234,254,0.5),rgba(248,250,252,0.92)_75%)] py-4 space-y-3 select-none pointer-events-none overflow-hidden"
                                  style={{
                                    WebkitMaskImage:
                                      "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
                                    maskImage:
                                      "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
                                  }}
                                  aria-hidden="true"
                                >
                                  <div
                                    ref={topRailRef}
                                    className="flex items-center justify-center gap-3 flex-nowrap whitespace-nowrap will-change-transform"
                                  >
                                    {[...RAIL_ONE, ...RAIL_ONE].map((label, idx) => (
                                      <span
                                        key={`${label}-${idx}`}
                                        className="px-4 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs font-mono font-medium text-slate-700 shadow-2xs shrink-0"
                                      >
                                        {label}
                                      </span>
                                    ))}
                                  </div>
                                  <div
                                    ref={bottomRailRef}
                                    className="flex items-center justify-center gap-3 flex-nowrap whitespace-nowrap will-change-transform"
                                  >
                                    {[...RAIL_TWO, ...RAIL_TWO].map((label, idx) => (
                                      <span
                                        key={`${label}-${idx}`}
                                        className="px-4 py-1.5 rounded-full bg-white border border-sky-200/80 text-xs font-semibold text-slate-800 shadow-2xs shrink-0"
                                      >
                                        {label}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
      </div>
                        </section>
                        );
}
