"use client";

import React from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { HardDrive, Server, Shield, Database } from "lucide-react";
import { formatBytes } from "@/lib/utils";

export default function AdminStoragePage() {
  const buckets = [
    {
      id: "bkt-vector-01",
      name: "nx-vector-embeddings-prod",
      bucketType: "Vector Embeddings & Cache",
      region: "us-central1 (Iowa)",
      capacity: 50 * 1024 * 1024 * 1024 * 1024,
      used: 0,
      encryption: "AES-256 GCM",
      status: "Active",
    },
    {
      id: "bkt-multimodal-02",
      name: "nx-multimodal-artifacts-prod",
      bucketType: "Veo & Vision Frame Store",
      region: "us-east4 (N. Virginia)",
      capacity: 100 * 1024 * 1024 * 1024 * 1024,
      used: 0,
      encryption: "AES-256 GCM",
      status: "Active",
    },
    {
      id: "bkt-telemetry-03",
      name: "nx-edge-telemetry-cold",
      bucketType: "Forensic Audit Ledger",
      region: "eu-west1 (Belgium)",
      capacity: 25 * 1024 * 1024 * 1024 * 1024,
      used: 0,
      encryption: "AES-256 GCM",
      status: "Active",
    },
  ];

  return (
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
        <AdminHeader
          title="Fleet Cloud Storage Infrastructure"
          subtitle="Global vector storage pools, multi-region replication nodes, and data isolation"
        />

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
            {/* 3 Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard
                title="Provisioned Storage Pool"
                value="175 TB"
                subtitle="Global vector pool allocation"
                icon={<HardDrive className="w-4 h-4 text-[#E35D3E]" />}
              />
              <StatCard
                title="Zero Data Retention"
                value="Enforced"
                subtitle="Transient inference pass-through"
                icon={<Shield className="w-4 h-4 text-emerald-600" />}
              />
              <StatCard
                title="Encrypted Buckets"
                value="3"
                subtitle="AES-256 tenant-isolated partitions"
                icon={<Database className="w-4 h-4 text-indigo-600" />}
              />
            </div>

            {/* Global Storage Pools Table */}
                  <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="text-sm font-bold text-[#111111]">
                        Core Multi-Tenant Storage Partitions
                      </h2>
                      <span className="text-[11px] font-medium text-slate-400">
                        Cross-region replicated
                      </span>
                    </div>

                          <div
                            tabIndex={0}
                            role="region"
                            aria-label="Core Multi-Tenant Storage Partitions"
                            className="overflow-x-auto"
                          >
                            <table className="w-full text-left text-xs">
                              <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400 uppercase text-[11px] font-bold tracking-wider">
                                <tr>
                                  <th className="py-3.5 px-6">Bucket Identifier</th>
                                  <th className="py-3.5 px-6">Class</th>
                                  <th className="py-3.5 px-6">Region Node</th>
                                  <th className="py-3.5 px-6">Capacity</th>
                                  <th className="py-3.5 px-6">Encryption</th>
                                  <th className="py-3.5 px-6">Status</th>
                                </tr>
                              </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {buckets.map((b) => (
                                        <tr key={b.id} className="hover:bg-slate-50/70 transition-colors">
                                          <td className="py-4 px-6 font-semibold text-[#111111]">
                                            <div className="flex items-center gap-2">
                                              <Server className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                              <span className="font-mono">{b.name}</span>
                                            </div>
                                          </td>
                                          <td className="py-4 px-6 text-slate-600">{b.bucketType}</td>
                                          <td className="py-4 px-6 text-slate-500">{b.region}</td>
                                          <td className="py-4 px-6 text-[#111111] font-semibold tabular-nums">
                                            {formatBytes(b.capacity)}
                                          </td>
                                          <td className="py-4 px-6 text-emerald-700 font-semibold">{b.encryption}</td>
                                          <td className="py-4 px-6">
                                            <Badge variant="success" size="sm">
                                              {b.status}
                                            </Badge>
                                          </td>
                                        </tr>
                ))}
                                      </tbody>
                                    </table>
          </div>
                              </div>
                          </div>
                        </div>
                        );
}
