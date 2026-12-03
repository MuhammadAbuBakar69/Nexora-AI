"use client";

import React from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Database, HardDrive, Server, Shield } from "lucide-react";

export default function CloudStoragePage() {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
      <DashboardHeader
        title="Cloud &amp; Vector Storage"
        subtitle="Manage provisioned semantic vector vaults and encrypted cache pools"
      />

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
        <div className="rounded-2xl bg-white p-6 border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-slate-100">
          <div className="sm:pr-6">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span>Total Provisioned</span>
              <HardDrive className="w-4 h-4 text-[#E35D3E]" />
            </div>
            <div className="text-2xl font-semibold text-[#111111]">0.0 GB</div>
            <p className="text-xs text-slate-400 mt-1">
              On-demand vector storage
            </p>
          </div>

          <div className="sm:px-6">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span>Encrypted Objects</span>
              <Database className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-2xl font-semibold text-[#111111]">0</div>
            <p className="text-xs text-slate-400 mt-1">Active cached vectors</p>
          </div>

          <div className="sm:pl-6">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
              <span>Storage Encryption</span>
              <Shield className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-semibold text-emerald-600">
              AES-256
            </div>
            <p className="text-xs text-slate-400 mt-1">Hardware key isolation</p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-10 text-center flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-2xl bg-[#F7F7FA] flex items-center justify-center text-slate-400 mb-3">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-semibold text-[#111111]">
            No Storage Buckets Provisioned
          </h3>
          <p className="text-xs text-slate-500 max-w-md mt-1 leading-relaxed">
            Storage vaults for vector embeddings and semantic cache are automatically provisioned when using the Nexora Vector Cache API or enabled for your workspace.
          </p>
        </div>
      </div>
    </div>
  );
}
