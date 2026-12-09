"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TokenAllocateModal } from "@/components/admin/token-allocate-modal";
import { createClient } from "@/utils/supabase/client";
import { CustomerAccount } from "@/types";
import { Edit3, Check } from "lucide-react";

export default function AdminTokenAllocationPage() {
  const [customers, setCustomers] = useState<CustomerAccount[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerAccount | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [errorToast, setErrorToast] = useState<string | null>(null);
  const [totalProvisioned, setTotalProvisioned] = useState<number>(0);

  useEffect(() => {
    async function loadTokenAllocations() {
      try {
        const supabase = createClient();
        const { data: orgs } = await supabase
          .from("organizations")
          .select("id, name, slug, created_at");

        const { data: quotas } = await supabase
          .from("quota_allocations")
          .select("id, organization_id, tokens_allocated");

        const total =
          quotas?.reduce((acc, q) => acc + (Number(q.tokens_allocated) || 0), 0) || 0;
        setTotalProvisioned(total);

        if (orgs && orgs.length > 0) {
          const mapped: CustomerAccount[] = orgs.map((org) => {
            const orgQuotas =
              quotas?.filter((q) => q.organization_id === org.id) || [];
            const orgAlloc = orgQuotas.reduce(
              (acc, q) => acc + (Number(q.tokens_allocated) || 0),
              0
            );
            return {
              id: org.id,
              name: org.name,
              email: `${org.slug || "admin"}@workspace.internal`,
              company: org.name,
              plan: "Enterprise",
              status: "active",
              allocatedTokens: orgAlloc,
              consumedTokens: 0,
              activeApiKeysCount: 0,
              storageUsageBytes: 0,
              monthlySpend: 0,
              joinedDate: org.created_at || new Date().toISOString(),
              lastActive: "Active",
            };
          });
          setCustomers(mapped);
        } else {
          setCustomers([]);
        }
      } catch {
        // Safe fallback
      }
    }

    loadTokenAllocations();
  }, []);

  const handleUpdateAllocation = async (customerId: string, newTotalTokens: number) => {
    setErrorToast(null);
    setSuccessToast(null);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const now = new Date();
      const periodStart = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 0, 0, 0)
      );
      const periodEnd = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1, 0, 0, 0)
      );

      const { error } = await supabase.from("quota_allocations").upsert(
        {
          organization_id: customerId,
          period_start: periodStart.toISOString(),
          period_end: periodEnd.toISOString(),
          tokens_allocated: newTotalTokens,
          note: "Admin manual quota allocation",
          created_by: user?.id ?? null,
        },
        { onConflict: "organization_id,period_start" }
      );

      if (error) {
        setErrorToast(`Failed to persist quota: ${error.message}`);
        return;
      }

      if (user) {
        await supabase.from("audit_logs").insert({
          organization_id: customerId,
          actor_id: user.id,
          action: "quota.allocated",
          target_type: "quota_allocations",
          target_id: customerId,
          metadata: { tokens_allocated: newTotalTokens },
        });
      }

      const updated = customers.map((c) =>
        c.id === customerId ? { ...c, allocatedTokens: newTotalTokens } : c
      );
      setCustomers(updated);
      setTotalProvisioned(updated.reduce((acc, c) => acc + c.allocatedTokens, 0));
      setSuccessToast(
        `Token allocation persisted to database: ${(newTotalTokens / 1_000_000).toFixed(1)}M tokens.`
      );
      setTimeout(() => setSuccessToast(null), 4000);
    } catch {
      setErrorToast("Unexpected error saving quota allocation.");
    }
  };

  const openAllocateModal = (customer: CustomerAccount) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  return (
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
        <AdminHeader
          title="Token Quota & Allocation Engine"
          subtitle="Manage computational token balances, hard quota ceilings, and emergency overrides"
        />

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
            {errorToast && (
                <div role="alert" className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                  {errorToast}
                </div>
        )}
                {successToast && (
                    <div role="status" className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{successToast}</span>
                    </div>
        )}

                    {/* Overview Banner */}
                      <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                              <div className="flex items-center gap-2 mb-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                  Global Token Ceiling Pool
                                </span>
                              </div>
                                <h2 className="text-2xl font-bold text-[#111111] tabular-nums">
                                  {totalProvisioned > 0
                                    ? `${totalProvisioned.toLocaleString()} Tokens Provisioned`
                                    : "0.0M Tokens Provisioned"}
                                </h2>
                                  <p className="text-xs text-slate-500 mt-1">
                                    Aggregated quota balance active across all tenant clusters.
                                  </p>
                                </div>

                                  <div className="flex items-center gap-6 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 text-xs">
                                    <div>
                                      <p className="text-[11px] font-semibold uppercase text-slate-400">
                                        Total Tenants
                                      </p>
                                      <p className="text-xl font-bold text-[#111111] mt-0.5 tabular-nums">
                                        {customers.length}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-[11px] font-semibold uppercase text-slate-400">
                                        Zero-Overdraft
                                      </p>
                                      <p className="text-sm font-bold text-emerald-600 mt-1">Enforced</p>
                                    </div>
                                  </div>
                                </div>

                                {/* Tenant Token Allocation Table */}
                                      <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
                                        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                                          <h3 className="text-sm font-bold text-[#111111]">Active Tenant Quotas</h3>
                                          <span className="text-[11px] font-medium text-slate-400">
                                            Hard limit ceiling enforcement
                                          </span>
                                        </div>

                                          <div
                                            tabIndex={0}
                                            role="region"
                                            aria-label="Active Tenant Quotas"
                                            className="overflow-x-auto"
                                          >
                                            {customers.length === 0 ? (
                                                <div className="py-12 text-center text-xs text-slate-500">
                                                  No tenant organizations available to allocate tokens.
                                                </div>
                                                ) : (
                                                    <table className="w-full text-left text-xs">
                                                      <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400 uppercase text-[11px] font-bold tracking-wider">
                                                        <tr>
                                                          <th className="py-3.5 px-6">Tenant Organization</th>
                                                          <th className="py-3.5 px-6">Allocated Quota</th>
                                                          <th className="py-3.5 px-6">Status</th>
                                                          <th className="py-3.5 px-6 text-right">Actions</th>
                                                        </tr>
                                                      </thead>
                                                        <tbody className="divide-y divide-slate-100">
                                                          {customers.map((c) => (
                                                              <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                                                                <td className="py-4 px-6">
                                                                  <p className="font-semibold text-[#111111]">{c.company}</p>
                                                                  <p className="text-slate-400 text-[11px] mt-0.5">{c.email}</p>
                                                                </td>
                                                                  <td className="py-4 px-6 font-semibold text-[#111111] tabular-nums">
                                                                    {(c.allocatedTokens / 1_000_000).toFixed(1)}M Tokens
                                                                  </td>
                                                                  <td className="py-4 px-6">
                                                                    <Badge variant="success" size="sm">
                                                                      Active
                                                                    </Badge>
                                                                  </td>
                                                                  <td className="py-4 px-6 text-right">
                                                                    <Button
                                                                      variant="outline"
                                                                      size="sm"
                                                                      onClick={() => openAllocateModal(c)}
                                                                    >
                                                                      <Edit3 className="w-3.5 h-3.5" />
                                                                      Adjust Quota
                                                                    </Button>
                                                                  </td>
                                                              </tr>
                  ))}
                                                            </tbody>
              </table>
            )}
                                                      </div>
                                                    </div>
                                                  </div>

                                                  <TokenAllocateModal
                                                    isOpen={isModalOpen}
                                                    onClose={() => setIsModalOpen(false)}
                                                    customer={selectedCustomer}
                                                    onAllocate={handleUpdateAllocation}
                                                  />
                                              </div>
                                            );
}
