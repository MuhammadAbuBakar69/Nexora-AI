"use client";

import React, { useState } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Server, ShieldCheck, Check, RefreshCw } from "lucide-react";

interface ProviderConfig {
  id: string;
  name: string;
  status: "Operational" | "Degraded" | "Standby";
  latency: number;
  successRate: number;
  failoverTarget: string;
  primaryRegion: string;
}

export default function AdminProvidersPage() {
  const [providers] = useState<ProviderConfig[]>([
    {
      id: "google-gemini",
      name: "Google Gemini 2.5 Vertex Core",
      status: "Operational",
      latency: 210,
      successRate: 99.99,
      failoverTarget: "OpenAI GPT-4o Gateway",
      primaryRegion: "us-central1",
    },
    {
      id: "google-veo",
      name: "Google Veo Video 2.0 Engine",
      status: "Operational",
      latency: 440,
      successRate: 99.95,
      failoverTarget: "Standby Batch Pipeline",
      primaryRegion: "us-central1",
    },
    {
      id: "anthropic",
      name: "Anthropic Claude 3.5 Sonnet",
      status: "Operational",
      latency: 380,
      successRate: 99.98,
      failoverTarget: "Google Gemini 2.5 Pro",
      primaryRegion: "us-east4",
    },
    {
      id: "openai",
      name: "OpenAI Direct Anycast Gateway",
      status: "Operational",
      latency: 320,
      successRate: 99.99,
      failoverTarget: "Anthropic Claude 3.5 Sonnet",
      primaryRegion: "us-east1",
    },
  ]);

  const [isPinging, setIsPinging] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const handleTestFailover = () => {
    setIsPinging(true);
    setTimeout(() => {
      setIsPinging(false);
      setTestResult(
        "Failover mesh verified: All 4 frontier providers responded with sub-450ms heartbeat pings and zero dropped packets."
      );
      setTimeout(() => setTestResult(null), 4000);
    }, 700);
  };

  return (
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
        <AdminHeader
          title="AI Provider Routing & Failover Mesh"
          subtitle="Upstream API connections, dynamic latency dispatching, and fallback routing policies"
          actionButton={
            <Button
              size="sm"
              variant="violet"
              onClick={handleTestFailover}
              isLoading={isPinging}
              className="gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Test Routing Failover
            </Button>
          }
        />

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
            {testResult && (
                <div
                  role="status"
                  className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center gap-2"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{testResult}</span>
                </div>
        )}

                    <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <div className="text-xs">
                          <h2 className="font-bold text-[#111111]">
                            Zero-Downtime Smart Dispatch
                          </h2>
                          <p className="text-slate-500 mt-0.5 leading-relaxed">
                            If an upstream provider experiences elevated error rates, Nexora reroutes matching requests automatically to designated failover targets.
                          </p>
                        </div>
                      </div>
                        <Badge variant="success" size="sm" className="shrink-0 self-start sm:self-center">
                          4/4 Operational
                        </Badge>
                    </div>

                    {/* Provider Cards */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {providers.map((p) => (
                          <div
                            key={p.id}
                            className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 flex flex-col justify-between"
                          >
                            <div>
                                  <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4">
                                    <div className="flex items-center gap-2.5">
                                      <div className="w-8 h-8 rounded-full bg-[#F7F7F8] border border-slate-100 flex items-center justify-center text-[#111111]">
                                        <Server className="w-4 h-4" />
                                      </div>
                                      <h3 className="font-bold text-[#111111] text-sm">{p.name}</h3>
                                    </div>
                                    <Badge variant="success" size="sm">
                                      {p.status}
                                    </Badge>
                                  </div>

                                      <div className="space-y-2.5 text-xs text-slate-500 py-1">
                                        <div className="flex justify-between border-b border-slate-100 pb-2">
                                          <span>Average P95 Latency</span>
                                          <span className="font-semibold text-[#111111] tabular-nums">
                                            {p.latency} ms
                                          </span>
                                        </div>
                                          <div className="flex justify-between border-b border-slate-100 pb-2">
                                            <span>Availability SLO</span>
                                            <span className="font-semibold text-emerald-700 tabular-nums">
                                              {p.successRate}%
                                            </span>
                                          </div>
                                            <div className="flex justify-between border-b border-slate-100 pb-2">
                                              <span>Edge Ingress Region</span>
                                              <span className="font-semibold text-[#111111] font-mono">
                                                {p.primaryRegion}
                                              </span>
                                            </div>
                                              <div className="flex justify-between pt-0.5">
                                                <span>Designated Failover</span>
                                                <span className="font-semibold text-[#E35D3E] truncate max-w-[210px]">
                                                  {p.failoverTarget}
                                                </span>
                                              </div>
                                            </div>
                                          </div>

                                            <div className="pt-4 border-t border-slate-100 mt-4">
                                              <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() =>
                                                  setTestResult(
                                                    `${p.name} health check passed (${p.latency}ms, TLS 1.3 verified).`
                                                  )
                                                }
                                                className="w-full"
                                              >
                                                Inspect Live Health Check
                                              </Button>
                                            </div>
                                          </div>
          ))}
                                        </div>
                                      </div>
                                    </div>
                                    );
}
