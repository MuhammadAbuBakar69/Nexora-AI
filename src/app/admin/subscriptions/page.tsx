"use client";

import React, { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/client";
import { CreditCard, TrendingUp, DollarSign, Check, X } from "lucide-react";

export default function AdminSubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const loadSubscriptions = async () => {
    try {
      const supabase = createClient();
      const [{ data: subs }, { data: txs }] = await Promise.all([
        supabase
          .from("subscriptions")
          .select("*, organizations(name, slug)")
          .order("created_at", { ascending: false }),
        supabase
          .from("payment_transactions")
          .select("*, organizations(name, slug)")
          .order("created_at", { ascending: false })
          .limit(30),
      ]);

      if (subs) setSubscriptions(subs);
      if (txs) setTransactions(txs);
    } catch {
      // Safe fallback
    }
  };

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const handleTransactionDecision = async (
    transactionId: string,
    action: "approve" | "reject"
  ) => {
    setActionNotice(null);
    const res = await fetch("/api/admin/payments/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transactionId, action }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setActionNotice(`Error: ${data.error || "Could not update payment."}`);
      return;
    }
    setActionNotice(
      action === "approve"
        ? "Payment verified: subscription & token quota activated."
        : "Payment marked as failed."
    );
    await loadSubscriptions();
  };

  return (
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
        <AdminHeader
          title="Tenant Subscriptions & Commercial Ledger"
          subtitle="Tier plans, recurring billing contracts, and payment verification queue"
        />

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
            {actionNotice && (
                <div
                  role="status"
                  className="p-3.5 rounded-2xl bg-white border border-slate-200 text-xs font-medium text-[#111111] shadow-2xs"
                >
                  {actionNotice}
                </div>
        )}

                {/* Metric Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <StatCard
                    title="Active Contracts"
                    value={subscriptions.filter((s) => s.status === "active").length.toString()}
                    subtitle="Verified tenant subscriptions"
                    icon={<CreditCard className="w-4 h-4 text-[#E35D3E]" />}
                  />
                  <StatCard
                    title="Pending Verifications"
                    value={transactions.filter((t) => t.status === "pending_verification").length.toString()}
                    subtitle="SadaPay / Raast transfers awaiting review"
                    icon={<DollarSign className="w-4 h-4 text-amber-600" />}
                  />
                  <StatCard
                    title="SLA Compliance"
                    value="99.99%"
                    subtitle="Enterprise contract adherence"
                    icon={<TrendingUp className="w-4 h-4 text-indigo-600" />}
                  />
                </div>

                {/* Payment Verification Queue */}
                      <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                          <h2 className="text-sm font-bold text-[#111111]">
                            Payment Transactions &amp; SadaPay / Raast Queue ({transactions.length})
                          </h2>
                          <span className="text-[11px] font-medium text-slate-400">
                            Safepay • PayFast • SadaPay
                          </span>
                        </div>

                          <div
                            tabIndex={0}
                            role="region"
                            aria-label="Payment Transactions"
                            className="overflow-x-auto"
                          >
                            {transactions.length === 0 ? (
                                <div className="py-10 text-center text-xs text-slate-500">
                                  No payment transactions recorded yet.
                                </div>
                                ) : (
                                    <table className="w-full text-left text-xs">
                                      <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400 uppercase text-[11px] font-bold tracking-wider">
                                        <tr>
                                          <th className="py-3.5 px-6">Organization</th>
                                          <th className="py-3.5 px-6">Gateway / Ref</th>
                                          <th className="py-3.5 px-6">Amount</th>
                                          <th className="py-3.5 px-6">Status</th>
                                          <th className="py-3.5 px-6 text-right">Actions</th>
                                        </tr>
                                      </thead>
                                        <tbody className="divide-y divide-slate-100">
                                          {transactions.map((tx) => (
                                              <tr key={tx.id} className="hover:bg-slate-50/70 transition-colors">
                                                <td className="py-4 px-6">
                                                    <p className="font-semibold text-[#111111]">
                                                      {tx.organizations?.name || "Workspace"}
                                                    </p>
                                                    <p className="text-slate-400 text-[11px] mt-0.5">{tx.plan}</p>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <p className="text-[#111111] font-semibold uppercase">{tx.gateway}</p>
                                                    <p className="text-slate-400 text-[11px] font-mono mt-0.5">
                                                      {tx.reference_code || tx.tracker_id}
                                                    </p>
                                                </td>
                                                  <td className="py-4 px-6 font-semibold text-[#111111] tabular-nums">
                                                    ₨{Number(tx.amount_pkr).toLocaleString()} PKR
                                                  </td>
                                                  <td className="py-4 px-6">
                                                    <Badge
                                                      variant={
                                                        tx.status === "paid"
                                                          ? "success"
                                                          : tx.status === "pending_verification"
                                                            ? "warning"
                                                            : "default"
                                                      }
                                                      size="sm"
                                                    >
                                                      {tx.status.replace("_", " ")}
                                                    </Badge>
                                                  </td>
                                                  <td className="py-4 px-6 text-right space-x-2">
                                                    {tx.status === "pending_verification" || tx.status === "pending" ? (
                                                      <>
                                                        <Button
                                                          size="sm"
                                                          onClick={() => handleTransactionDecision(tx.id, "approve")}
                                                        >
                                                          <Check className="w-3.5 h-3.5" />
                                                          Approve
                                                        </Button>
                                                        <Button
                                                          variant="danger"
                                                          size="sm"
                                                          onClick={() => handleTransactionDecision(tx.id, "reject")}
                                                        >
                                                          <X className="w-3.5 h-3.5" />
                                                          Reject
                                                        </Button>
                                                      </>
                                                    ) : (
                          <span className="text-xs font-medium text-slate-400">Settled</span>
                                                    )}
                                                  </td>
                                              </tr>
                  ))}
                                            </tbody>
              </table>
            )}
                                      </div>
                                    </div>

                                    {/* Tenant Subscriptions Table */}
                                          <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
                                            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                                              <h2 className="text-sm font-bold text-[#111111]">
                                                Subscribed Organizations ({subscriptions.length})
                                              </h2>
                                              <span className="text-[11px] font-medium text-slate-400">
                                                Real-time ledger
                                              </span>
                                            </div>

                                              <div
                                                tabIndex={0}
                                                role="region"
                                                aria-label="Subscribed Organizations"
                                                className="overflow-x-auto"
                                              >
                                                {subscriptions.length === 0 ? (
                                                    <div className="py-12 text-center text-xs text-slate-500">
                                                      No active commercial subscriptions registered yet.
                                                    </div>
                                                    ) : (
                                                        <table className="w-full text-left text-xs">
                                                          <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400 uppercase text-[11px] font-bold tracking-wider">
                                                            <tr>
                                                              <th className="py-3.5 px-6">Tenant Organization</th>
                                                              <th className="py-3.5 px-6">Plan Tier</th>
                                                              <th className="py-3.5 px-6">Status</th>
                                                              <th className="py-3.5 px-6">Current Period End</th>
                                                            </tr>
                                                          </thead>
                                                            <tbody className="divide-y divide-slate-100">
                                                              {subscriptions.map((sub) => (
                                                                  <tr key={sub.id} className="hover:bg-slate-50/70 transition-colors">
                                                                    <td className="py-4 px-6">
                                                                        <p className="font-semibold text-[#111111]">
                                                                          {sub.organizations?.name || "Workspace"}
                                                                        </p>
                                                                          <p className="text-slate-400 text-[11px] font-mono mt-0.5">
                                                                            {sub.organizations?.slug || sub.organization_id}
                                                                          </p>
                                                                        </td>
                                                                        <td className="py-4 px-6">
                                                                          <Badge variant="default" size="sm">
                                                                            {sub.plan}
                                                                          </Badge>
                                                                        </td>
                                                                        <td className="py-4 px-6">
                                                                          <Badge variant={sub.status === "active" ? "success" : "warning"} size="sm">
                                                                            {sub.status}
                                                                          </Badge>
                                                                        </td>
                                                                          <td className="py-4 px-6 text-slate-500">
                                                                            {sub.current_period_end
                                                                              ? new Date(sub.current_period_end).toLocaleDateString()
                                                                              : "Perpetual"}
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
