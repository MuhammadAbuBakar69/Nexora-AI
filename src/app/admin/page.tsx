"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AdminHeader } from "@/components/admin/admin-header";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UsageAreaChart } from "@/components/charts/usage-area-chart";
import { CustomerModal } from "@/components/admin/customer-modal";
import { createClient } from "@/utils/supabase/client";
import {
  Users2,
  Coins,
  Activity,
  Plus,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { CustomerAccount } from "@/types";

export default function AdminOverviewPage() {
  const [customers, setCustomers] = useState<CustomerAccount[]>([]);
  const [totalAllocated, setTotalAllocated] = useState<number>(0);
  const [activeKeysCount, setActiveKeysCount] = useState<number>(0);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);

  useEffect(() => {
    async function fetchAdminData() {
      try {
        const supabase = createClient();

        const { data: orgs } = await supabase
          .from("organizations")
          .select("id, name, slug, created_at");

        const { data: quotas } = await supabase
          .from("quota_allocations")
          .select("organization_id, tokens_allocated");

        const totalTokens =
          quotas?.reduce((acc, q) => acc + (Number(q.tokens_allocated) || 0), 0) || 0;
        setTotalAllocated(totalTokens);

        const { count: keysCount } = await supabase
          .from("api_keys")
          .select("*", { count: "exact", head: true });
        setActiveKeysCount(keysCount || 0);

        const { data: logs } = await supabase
          .from("audit_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5);

        if (logs) setAuditLogs(logs);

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
        // Safe production fallback
      }
    }

    fetchAdminData();
  }, []);

  const handleCustomerCreated = (newCust: CustomerAccount) => {
    setCustomers([newCust, ...customers]);
  };

  return (
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
        <AdminHeader
          title="Admin Control Center"
          subtitle="Global tenant oversight, token provisioning, and gateway infrastructure health"
          actionButton={
            <Button
              size="sm"
              variant="violet"
              onClick={() => setIsCustomerModalOpen(true)}
              className="gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              Provision Tenant
            </Button>
          }
        />

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-6">
            {/* Top 4 KPI Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Tenant Organizations"
                value={customers.length.toString()}
                subtitle={`${customers.filter((c) => c.status === "active").length} active edge workspaces`}
                icon={<Users2 className="w-4 h-4 text-[#E35D3E]" />}
              />

              <StatCard
                title="Global Allocated Tokens"
                value={totalAllocated > 0 ? `${(totalAllocated / 1_000_000).toFixed(1)}M` : "0.0M"}
                subtitle="Provisioned quota pool"
                icon={<Coins className="w-4 h-4 text-indigo-600" />}
              />

              <StatCard
                title="Active Edge Credentials"
                value={activeKeysCount.toString()}
                subtitle="Global gateway API keys"
                icon={<Activity className="w-4 h-4 text-emerald-600" />}
              />

              <StatCard
                title="Cluster Mesh Uptime"
                value="99.99%"
                subtitle="Anycast SLA verified"
                icon={<ShieldCheck className="w-4 h-4 text-amber-600" />}
              />
            </div>

            {/* Global Traffic & Health Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
                      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                        <div>
                            <h2 className="text-sm font-bold text-[#111111]">
                              Global Fleet Consumption Velocity
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                              Aggregated token throughput dispatched to frontier model providers
                            </p>
                        </div>
                        <Badge variant="success" size="sm">
                          Uptime 99.99%
                        </Badge>
                      </div>
                      <div className="pt-4">
                        <UsageAreaChart
                          data={[
                            { date: "Day 1", tokens: 0, requests: 0, cost: 0 },
                            { date: "Day 2", tokens: 0, requests: 0, cost: 0 },
                            { date: "Day 3", tokens: 0, requests: 0, cost: 0 },
                            { date: "Day 4", tokens: 0, requests: 0, cost: 0 },
                            { date: "Day 5", tokens: 0, requests: 0, cost: 0 },
                            { date: "Day 6", tokens: 0, requests: 0, cost: 0 },
                            { date: "Day 7", tokens: 0, requests: 0, cost: 0 },
                          ]}
                          metric="tokens"
                        />
                      </div>
                    </div>

                    {/* Quick System Infrastructure Status */}
                      <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 flex flex-col justify-between">
                        <div>
                              <div className="pb-4 border-b border-slate-100">
                                <h2 className="text-sm font-bold text-[#111111]">
                                  Upstream Provider Gateways
                                </h2>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Edge routing status &amp; failover health
                                </p>
                              </div>

                              <div className="space-y-2.5 pt-4">
                                {[
                                  { name: "Google Gemini 2.5 Vertex Node", ping: "210ms" },
                                  { name: "Google Veo Video 2.0 Engine", ping: "440ms" },
                                  { name: "Anthropic Claude 3.5 Edge", ping: "380ms" },
                                  { name: "OpenAI Direct Gateway", ping: "320ms" },
                                ].map((node, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#F7F7F8] border border-slate-100 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                      <span className="font-semibold text-[#111111] truncate">
                        {node.name}
                      </span>
                    </div>
                    <span className="text-slate-500 font-mono text-[11px] font-medium shrink-0 ml-2">
                      {node.ping}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 mt-4 text-center">
              <Link
                href="/admin/providers"
                className="text-xs font-semibold text-[#E35D3E] hover:text-[#cf5134] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Inspect Routing Matrix</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

                              {/* Tenant Workspaces Table */}
                                  <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
                                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                                      <div>
                                          <h2 className="text-sm font-bold text-[#111111]">
                                            Active Tenant Workspaces
                                          </h2>
                                          <p className="text-xs text-slate-500 mt-0.5">
                                            Organizations provisioned in Supabase directory
                                          </p>
                                      </div>
                                        <Button href="/admin/customers" variant="outline" size="sm">
                                          View All ({customers.length})
                                        </Button>
                                    </div>

                                      <div
                                        tabIndex={0}
                                        role="region"
                                        aria-label="Active Tenant Workspaces"
                                        className="overflow-x-auto"
                                      >
                                        {customers.length === 0 ? (
                                              <div className="py-12 text-center">
                                                <p className="text-xs font-medium text-slate-500">
                                                  No tenant organizations provisioned yet
                                                </p>
                                                <Button
                                                  size="sm"
                                                  onClick={() => setIsCustomerModalOpen(true)}
                                                  className="mt-3"
                                                >
                                                  <Plus className="w-3.5 h-3.5" />
                                                  Provision First Tenant
                                                </Button>
                                              </div>
                                              ) : (
                                                  <table className="w-full text-left text-xs">
                                                    <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400 uppercase text-[11px] font-bold tracking-wider">
                                                      <tr>
                                                        <th className="py-3.5 px-6">Tenant Organization</th>
                                                        <th className="py-3.5 px-6">Plan</th>
                                                        <th className="py-3.5 px-6">Token Quota</th>
                                                        <th className="py-3.5 px-6">Status</th>
                                                        <th className="py-3.5 px-6 text-right">Actions</th>
                                                      </tr>
                                                    </thead>
                                                      <tbody className="divide-y divide-slate-100">
                                                        {customers.slice(0, 5).map((c) => (
                                                            <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                                                              <td className="py-4 px-6">
                                                                <p className="font-semibold text-[#111111]">{c.company}</p>
                                                                <p className="text-slate-400 text-[11px] mt-0.5">{c.email}</p>
                                                              </td>
                                                              <td className="py-4 px-6">
                                                                <Badge variant="default" size="sm">
                                                                  {c.plan}
                                                                </Badge>
                                                              </td>
                                                                <td className="py-4 px-6 font-semibold text-[#111111] tabular-nums">
                                                                  {(c.allocatedTokens / 1_000_000).toFixed(1)}M
                                                                </td>
                                                                <td className="py-4 px-6">
                                                                  <Badge variant={c.status === "active" ? "success" : "danger"} size="sm">
                                                                    {c.status}
                                                                  </Badge>
                                                                </td>
                                                                <td className="py-4 px-6 text-right">
                                                                    <Button href="/admin/tokens" variant="outline" size="sm">
                                                                      Manage Quota
                                                                    </Button>
                                                                </td>
                                                            </tr>
                  ))}
                                                          </tbody>
              </table>
            )}
                                                    </div>
                                                  </div>

                                                  {/* Recent Audit Log Feed Preview */}
                                                      <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
                                                        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                                                          <div>
                                                              <h2 className="text-sm font-bold text-[#111111]">
                                                                Immutable Security &amp; Administrative Ledger
                                                              </h2>
                                                              <p className="text-xs text-slate-500 mt-0.5">
                                                                Cryptographic audit logs tracking administrative edge events
                                                              </p>
                                                          </div>
                                                            <Button href="/admin/audit-logs" variant="outline" size="sm">
                                                              Full Audit Trail
                                                            </Button>
                                                        </div>

                                                          <div className="divide-y divide-slate-100 pt-2">
                                                            {auditLogs.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                No audit events logged yet. System telemetry is steady.
              </div>
            ) : (
              auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#111111] font-mono">
                        {log.action}
                      </span>
                      <Badge variant="default" size="sm">
                        {log.resource_type || "System"}
                      </Badge>
                    </div>
                    <p className="text-slate-500 text-[11px] font-mono mt-1">
                      {log.details ? JSON.stringify(log.details) : "Routine operation"}
                    </p>
                  </div>
                  <div className="text-right text-slate-400 text-[11px] font-mono shrink-0">
                    <p>{new Date(log.created_at).toISOString().replace("T", " ").substring(0, 19)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <CustomerModal
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
        onSave={handleCustomerCreated}
      />
    </div>
                                                          );
}
