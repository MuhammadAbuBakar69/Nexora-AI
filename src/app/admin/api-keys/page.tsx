"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/utils/supabase/client";
import { ApiKey } from "@/types";
import { Key, ShieldCheck } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function AdminApiManagementPage() {
  const [keys, setKeys] = useState<(ApiKey & { tenantName: string })[]>([]);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    async function loadAllKeys() {
      try {
        const supabase = createClient();
        const { data: dbKeys } = await supabase
          .from("api_keys")
          .select("*, organizations(name)")
          .order("created_at", { ascending: false });

        if (dbKeys && dbKeys.length > 0) {
          setKeys(
            dbKeys.map((k) => ({
              id: k.id,
              name: k.name,
              prefix: k.prefix,
              maskedKey: `${k.prefix}••••••••••••••••${k.last_four}`,
              permissions: k.permissions || [],
              createdAt: k.created_at,
              lastUsedAt: k.last_used_at,
              status: k.status,
              rateLimitRpm: k.rate_limit_rpm,
              totalRequests: 0,
              tenantName: k.organizations?.name || "Global Workspace",
            }))
          );
        } else {
          setKeys([]);
        }
      } catch {
        // Safe fallback
      }
    }

    loadAllKeys();
  }, []);

  const handleRevokeKey = async (id: string) => {
    setActionError(null);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("api_keys")
        .update({ status: "revoked" })
        .eq("id", id);

      if (error) {
        setActionError(error.message);
        return;
      }

      setKeys(keys.map((k) => (k.id === id ? { ...k, status: "revoked" } : k)));
    } catch {
      setActionError("Failed to revoke API key.");
    }
  };

  return (
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
        <AdminHeader
          title="Edge API Credentials & Rate Governance"
          subtitle="Manage global routing keys, rate ceilings, SHA-256 validation hashes, and revocations"
        />

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
            {actionError && (
                <div role="alert" className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                  {actionError}
                </div>
        )}

                {/* Security Notice */}
                        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-start gap-3.5">
                            <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                              <ShieldCheck className="w-4 h-4" />
                            </div>
                            <div className="text-xs">
                              <h2 className="font-bold text-[#111111]">
                                Hardened Cryptographic Storage Enforced
                              </h2>
                              <p className="text-slate-500 mt-0.5 leading-relaxed">
                                Secret keys are hashed with SHA-256 upon generation. The edge gateway validates signatures at layer 7.
                              </p>
                            </div>
                          </div>
                            <Badge variant="success" size="sm" className="shrink-0 self-start sm:self-center">
                              TLS 1.3 / E2E
                            </Badge>
                        </div>

                        {/* Global Keys Table */}
                              <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
                                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                                  <h3 className="text-sm font-bold text-[#111111]">
                                    Active Credentials ({keys.length})
                                  </h3>
                                    <span className="text-[11px] font-medium text-slate-400">
                                      Anycast edge routing
                                    </span>
                                </div>

                                  <div
                                    tabIndex={0}
                                    role="region"
                                    aria-label="Active Credentials"
                                    className="overflow-x-auto"
                                  >
                                    {keys.length === 0 ? (
                                        <div className="py-12 text-center text-xs text-slate-500">
                                          No active API keys found in directory.
                                        </div>
                                        ) : (
                                            <table className="w-full text-left text-xs">
                                              <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400 uppercase text-[11px] font-bold tracking-wider">
                                                <tr>
                                                  <th className="py-3.5 px-6">Key Identifier</th>
                                                  <th className="py-3.5 px-6">Tenant Workspace</th>
                                                  <th className="py-3.5 px-6">Masked Fingerprint</th>
                                                  <th className="py-3.5 px-6">Rate Ceiling</th>
                                                  <th className="py-3.5 px-6">Status</th>
                                                  <th className="py-3.5 px-6 text-right">Actions</th>
                                                </tr>
                                              </thead>
                                                <tbody className="divide-y divide-slate-100">
                                                  {keys.map((k) => (
                                                      <tr key={k.id} className="hover:bg-slate-50/70 transition-colors">
                                                        <td className="py-4 px-6">
                                                          <div className="flex items-center gap-2">
                                                            <Key className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                                            <span className="font-semibold text-[#111111]">{k.name}</span>
                                                          </div>
                                                            <span className="text-[11px] text-slate-400 block mt-0.5">
                                                              Created {formatDate(k.createdAt)}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-6 font-semibold text-[#111111]">{k.tenantName}</td>
                                                        <td className="py-4 px-6 text-slate-500 font-mono">{k.maskedKey}</td>
                                                        <td className="py-4 px-6 text-[#111111] font-semibold tabular-nums">
                                                          {k.rateLimitRpm} RPM
                                                        </td>
                                                        <td className="py-4 px-6">
                                                          <Badge variant={k.status === "active" ? "success" : "danger"} size="sm">
                                                            {k.status}
                                                          </Badge>
                                                        </td>
                                                        <td className="py-4 px-6 text-right">
                                                          {k.status === "active" && (
                                                            <Button
                                                              variant="danger"
                                                              size="sm"
                                                              onClick={() => handleRevokeKey(k.id)}
                                                            >
                                                              Revoke
                                                            </Button>
                                                          )}
                                                        </td>
                                                      </tr>
                  ))}
                                                    </tbody>
              </table>
            )}
                                              </div>
                                            </div>
                                          </div>
                                      </div>
                                    );
}
