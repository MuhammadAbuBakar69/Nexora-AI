"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "animejs";
import { CheckCircle2, Globe2, Activity } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const REGIONS = [
  {
    id: "iad",
    name: "US-East (Virginia)",
    code: "iad-edge-01",
    latency: "14 ms",
    health: "Optimal",
    throughput: "14.2k req/s",
    providers: ["Google", "Anthropic", "OpenAI"],
    uptime: "99.99%",
  },
  {
    id: "pdx",
    name: "US-West (Oregon)",
    code: "pdx-edge-02",
    latency: "18 ms",
    health: "Optimal",
    throughput: "9.8k req/s",
    providers: ["Google", "OpenAI"],
    uptime: "99.99%",
  },
  {
    id: "fra",
    name: "EU-Central (Frankfurt)",
    code: "fra-edge-01",
    latency: "19 ms",
    health: "Optimal",
    throughput: "12.5k req/s",
    providers: ["Google", "Anthropic", "OpenAI"],
    uptime: "99.99%",
  },
  {
    id: "sin",
    name: "AP-East (Singapore)",
    code: "sin-edge-01",
    latency: "24 ms",
    health: "Optimal",
    throughput: "7.6k req/s",
    providers: ["Google", "OpenAI"],
    uptime: "99.99%",
  },
];

export function EdgeTopologySection() {
  const [selectedRegion, setSelectedRegion] = useState("iad");
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".topology-region-card",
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
    if (prefersReduced || !boardRef.current) return;

    const anim = animate(boardRef.current, {
      opacity: [0.45, 1],
      translateY: [8, 0],
      duration: 320,
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [selectedRegion]);

  const active = REGIONS.find((r) => r.id === selectedRegion) || REGIONS[0];

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-white border-b border-slate-100 select-none relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-medium text-sky-700 mb-4">
            <Globe2 className="w-3.5 h-3.5" />
            <span>32 Global Edge PoPs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-slate-900 leading-[1.12] mb-4">
            Sub-20ms inference routing across global points of presence
          </h2>
          <p className="text-base font-medium text-slate-600 leading-[1.65]">
            Requests hit the nearest physical Anycast node via BGP Anycast routing, minimizing time-to-first-token (TTFT) with resilient zero-packet-drop failover.
          </p>
        </div>

        {/* Region Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {REGIONS.map((reg) => {
            const isSelected = selectedRegion === reg.id;
            return (
              <button
                key={reg.id}
                type="button"
                onClick={() => setSelectedRegion(reg.id)}
                className={`topology-region-card p-5 text-left rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#FAFBFF] border-sky-300 shadow-[0_12px_36px_rgba(14,165,233,0.12)] ring-1 ring-sky-200"
                    : "bg-white hover:bg-[#FAFBFF] border-slate-200/80 hover:border-slate-300 hover:-translate-y-0.5"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400">{reg.code}</span>
                  <span className="relative flex h-2.5 w-2.5">
                    {isSelected && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                </div>

                <div className="text-sm font-semibold text-slate-900 mb-2">
                  {reg.name}
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold text-slate-900 tracking-tight">
                    {reg.latency}
                  </span>
                  <span className="text-xs font-medium text-slate-400">TTFT</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Region Telemetry Card */}
        <div
          ref={boardRef}
          className="bg-[#FAFBFF] rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-[0_18px_50px_rgba(15,23,42,0.05)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 space-y-5">
              <div className="flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-emerald-600" />
                <span className="text-base font-bold text-slate-900">{active.name}</span>
                <span className="text-xs font-mono text-slate-400">({active.code})</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/70">
                  <span className="text-xs text-slate-400 font-medium block">Health Status</span>
                  <span className="font-bold text-emerald-700 text-base mt-1 block">
                    {active.health}
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/70">
                  <span className="text-xs text-slate-400 font-medium block">Throughput</span>
                  <span className="font-bold text-slate-900 text-base mt-1 block">
                    {active.throughput}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-500 leading-relaxed">
                Hardware-accelerated edge routing node with local vector caching and zero-copy packet proxying directly into Google Cloud, AWS, and Cloudflare interconnects.
              </p>
            </div>

            <div className="md:col-span-7 flex flex-col justify-between bg-white rounded-2xl border border-slate-200/70 p-6 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-semibold text-slate-500 block">
                  Supported Upstream Mesh Providers
                </span>
                <div className="flex flex-wrap gap-2">
                  {active.providers.map((p) => (
                    <span
                      key={p}
                      className="px-3.5 py-1.5 rounded-full bg-[#FAFBFF] border border-slate-200 text-xs font-semibold text-slate-700"
                    >
                      {p} Direct Interconnect
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                <span className="text-slate-500 font-medium">Financial SLA Guarantee</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {active.uptime} Backed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
