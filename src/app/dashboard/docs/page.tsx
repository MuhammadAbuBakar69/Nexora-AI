"use client";

import React, { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Button } from "@/components/ui/button";
import { Copy, Check, Terminal, Code2, ShieldAlert } from "lucide-react";

export default function DocsPage() {
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  const [origin, setOrigin] = useState("https://your-domain.com");

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const curlSnippet = `curl -X POST ${origin}/api/v1/chat/completions \\
  -H "Authorization: Bearer nx_live_YOUR_KEY_HERE" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gemini-3.8-flash",
    "messages": [
      {"role": "user", "content": "Analyze our infrastructure architecture latency metrics."}
    ]
  }'`;

  const pythonSnippet = `import os
from openai import OpenAI

# The Nexora Anycast Gateway is 100% OpenAI-SDK compatible
client = OpenAI(
    base_url="${origin}/api/v1",
    api_key=os.environ.get("NEXORA_API_KEY")
)

response = client.chat.completions.create(
    model="gemini-3.8-flash", # Or "google-veo-video-2", "claude-3-5-sonnet", "gpt-4o"
    messages=[
        {"role": "user", "content": "Generate technical system architecture draft."}
    ]
)

print(response.choices[0].message.content)`;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
      <DashboardHeader
        title="Developer Quickstart"
        subtitle="Standardized HTTP and SDK integration routes for the Nexora Anycast Gateway"
      />

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5 max-w-5xl">
        {/* Quickstart 3-step section */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
          <div className="pb-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-[#111111]">
              Rapid Edge Integration Protocol
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Connect your production application to Gemini, Veo, Claude, and GPT in 3 steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-xs">
            <div className="p-4 rounded-xl bg-[#F7F7FA]">
              <span className="text-[#E35D3E] font-semibold block mb-1">01. Provision Key</span>
              <p className="text-slate-500 text-xs leading-relaxed">
                Create a scoped API key from the API Keys tab. Rate limits and model permissions are enforced server-side.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F7F7FA]">
              <span className="text-[#E35D3E] font-semibold block mb-1">02. Point Base URL</span>
              <p className="text-slate-500 text-xs leading-relaxed">
                Set your upstream client base URL to <code className="bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-900 font-mono text-[11px]">{origin}/api/v1</code>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F7F7FA]">
              <span className="text-[#E35D3E] font-semibold block mb-1">03. Route Inference</span>
              <p className="text-slate-500 text-xs leading-relaxed">
                Pass your desired model tag (e.g. <code className="bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-900 font-mono text-[11px]">gemini-3.8-flash</code>) in the payload.
              </p>
            </div>
          </div>
        </div>

        {/* Python SDK Example */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#E35D3E]" />
              <span className="text-xs font-semibold text-[#111111]">
                Python SDK (OpenAI SDK Drop-in)
              </span>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard("python", pythonSnippet)}
              className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
            >
              {copiedSnippet === "python" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSnippet === "python" ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-[#0F172A] text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
            {pythonSnippet}
          </pre>
        </div>

        {/* cURL Example */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#E35D3E]" />
              <span className="text-xs font-semibold text-[#111111]">
                cURL CLI Request
              </span>
            </div>
            <button
              type="button"
              onClick={() => copyToClipboard("curl", curlSnippet)}
              className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
            >
              {copiedSnippet === "curl" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSnippet === "curl" ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-[#0F172A] text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
            {curlSnippet}
          </pre>
        </div>
      </div>
    </div>
  );
}
