"use client";

import React, { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Button } from "@/components/ui/button";
import { Boxes, Zap, Terminal, Copy, Check, ArrowRight, Video, Sparkles, Cpu } from "lucide-react";

interface GatewayModel {
  id: string;
  name: string;
  provider: "Google" | "Anthropic" | "OpenAI";
  modality: "Multimodal LLM" | "Generative Video" | "Code & Reasoning" | "Embeddings";
  contextWindow: string;
  inputPricing: string;
  outputPricing: string;
  unit: string;
  status: "ONLINE" | "PROVISIONED";
  description: string;
}

const SUPPORTED_GATEWAY_MODELS: GatewayModel[] = [
  {
    id: "gemini-2.5-flash",
    name: "Google Gemini 2.5 Flash",
    provider: "Google",
    modality: "Multimodal LLM",
    contextWindow: "1,048,576 tokens",
    inputPricing: "$0.075 / 1M tokens",
    outputPricing: "$0.30 / 1M tokens",
    unit: "tokens",
    status: "ONLINE",
    description: "Ultra-fast multimodal reasoning model with 1M native context and sub-20ms first-token latency.",
  },
  {
    id: "gemini-2.5-pro",
    name: "Google Gemini 2.5 Pro",
    provider: "Google",
    modality: "Multimodal LLM",
    contextWindow: "2,097,152 tokens",
    inputPricing: "$1.25 / 1M tokens",
    outputPricing: "$5.00 / 1M tokens",
    unit: "tokens",
    status: "ONLINE",
    description: "Frontier multimodal flagship for complex mathematical reasoning, code generation, and vast corpus synthesis.",
  },
  {
    id: "google-veo-video-2",
    name: "Google Veo Video Engine",
    provider: "Google",
    modality: "Generative Video",
    contextWindow: "1080p / 60fps",
    inputPricing: "$0.150 / active second",
    outputPricing: "Included in per-second rate",
    unit: "seconds",
    status: "ONLINE",
    description: "High-definition generative video creation with cinematic lighting, prompt adherence, and consistent temporal physics.",
  },
  {
    id: "claude-3-5-sonnet",
    name: "Anthropic Claude 3.5 Sonnet",
    provider: "Anthropic",
    modality: "Code & Reasoning",
    contextWindow: "200,000 tokens",
    inputPricing: "$3.00 / 1M tokens",
    outputPricing: "$15.00 / 1M tokens",
    unit: "tokens",
    status: "ONLINE",
    description: "State-of-the-art software engineering, instruction execution, and architectural code analysis.",
  },
  {
    id: "gpt-4o",
    name: "OpenAI GPT-4o",
    provider: "OpenAI",
    modality: "Multimodal LLM",
    contextWindow: "128,000 tokens",
    inputPricing: "$2.50 / 1M tokens",
    outputPricing: "$10.00 / 1M tokens",
    unit: "tokens",
    status: "ONLINE",
    description: "Omni-modal conversational intelligence and structured JSON data extraction at high throughput.",
  },
  {
    id: "text-embedding-3-large",
    name: "OpenAI Text Embeddings 3",
    provider: "OpenAI",
    modality: "Embeddings",
    contextWindow: "8,191 tokens",
    inputPricing: "$0.020 / 1M tokens",
    outputPricing: "N/A (Vector Output)",
    unit: "tokens",
    status: "ONLINE",
    description: "High-density 3072-dimensional semantic vector representations for enterprise semantic search and RAG.",
  },
];

export default function ModelsCatalogPage() {
  const [selectedProvider, setSelectedProvider] = useState<string>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const providers = ["All", "Google", "Anthropic", "OpenAI"];

  const filteredModels =
    selectedProvider === "All"
      ? SUPPORTED_GATEWAY_MODELS
      : SUPPORTED_GATEWAY_MODELS.filter((m) => m.provider === selectedProvider);

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
      <DashboardHeader
        title="AI Models Catalog"
        subtitle="Gateway-routed models accessible via your scoped Nexora API key"
      />

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
          <div className="flex flex-wrap items-center gap-1.5">
            {providers.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setSelectedProvider(p)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedProvider === p
                    ? "bg-[#E35D3E] text-white shadow-xs"
                    : "bg-[#F7F7FA] text-slate-600 hover:text-slate-900"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-400">
            Showing {filteredModels.length} endpoints
          </span>
        </div>

        {/* Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredModels.map((model) => (
            <div
              key={model.id}
              className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-5 flex flex-col justify-between hover:border-slate-200 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-[11px] font-medium rounded-full bg-[#F7F7FA] px-2.5 py-0.5 text-slate-600">
                    {model.provider}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {model.status}
                  </span>
                </div>

                <div className="mt-3.5">
                  <h3 className="text-sm font-bold text-[#111111]">
                    {model.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-2 text-[11px] font-mono text-slate-400">
                    <span>{model.modality}</span>
                    <span>•</span>
                    <span>{model.contextWindow}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {model.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Input Pricing:</span>
                  <span className="font-semibold text-slate-900">{model.inputPricing}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Output / Unit:</span>
                  <span className="font-semibold text-slate-900">{model.outputPricing}</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyId(model.id)}
                  className="w-full mt-2 py-2 px-3 rounded-full bg-[#F7F7FA] hover:bg-slate-200/70 text-xs font-semibold flex items-center justify-center gap-1.5 text-slate-800 transition-colors cursor-pointer"
                >
                  {copiedId === model.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied: {model.id}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Model Identifier</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
