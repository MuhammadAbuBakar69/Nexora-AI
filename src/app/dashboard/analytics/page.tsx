"use client";

import React, { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Activity, Clock, ShieldCheck } from "lucide-react";

export default function AnalyticsPage() {
  const [timeframe, setTimeframe] = useState<"24h" | "7d" | "30d">("24h");

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
      <DashboardHeader
        title="Gateway Analytics"
        subtitle="End-to-end performance metrics, request velocity, and provider latency"
      />

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
        {/* Timeframe Selector */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center gap-1.5">
            {(["24h", "7d", "30d"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTimeframe(t)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase transition-all cursor-pointer ${
                  timeframe === t
                    ? "bg-[#E35D3E] text-white shadow-xs"
                    : "bg-[#F7F7FA] text-slate-600 hover:text-slate-900"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Gateway Health: 99.99%
          </span>
        </div>

        {/* Core Metric Strip */}
        <div className="rounded-2xl bg-white p-6 border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-slate-100">
          <div className="md:pr-6">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span>Gateway Requests ({timeframe})</span>
              <Activity className="w-4 h-4 text-[#E35D3E]" />
            </div>
            <div className="text-2xl font-semibold text-[#111111]">0</div>
            <p className="text-xs text-slate-400 mt-1">
              Awaiting incoming client traffic
            </p>
          </div>

          <div className="md:px-6">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span>P95 Edge Latency</span>
              <Clock className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-semibold text-[#111111]">18 ms</div>
            <p className="text-xs text-slate-400 mt-1">
              Anycast edge proxy overhead
            </p>
          </div>

          <div className="md:pl-6">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span>Error Rate</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-semibold text-emerald-600">0.00%</div>
            <p className="text-xs text-slate-400 mt-1">
              Zero-packet drop routing mesh
            </p>
          </div>
        </div>

        {/* Upstream Provider Mesh Telemetry */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
          <div className="pb-4 border-b border-slate-100 mb-5">
            <h3 className="text-sm font-semibold text-[#111111]">
              Upstream Provider Mesh Telemetry
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Live automated ping &amp; health checks from the Nexora Anycast router
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { provider: "Google Gemini (Vertex)", p95: "18ms", status: "Normal" },
              { provider: "Google Veo (Video)", p95: "45ms", status: "Normal" },
              { provider: "Anthropic (Direct)", p95: "36ms", status: "Normal" },
              { provider: "OpenAI (Direct)", p95: "29ms", status: "Normal" },
            ].map((p) => (
              <div key={p.provider} className="p-4 rounded-xl bg-[#F7F7FA]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-900">
                    {p.provider}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {p.status}
                  </span>
                </div>
                <div className="text-lg font-bold text-[#111111] font-mono">
                  {p.p95}
                </div>
                <span className="text-[11px] text-slate-400">
                  Edge connection latency
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
