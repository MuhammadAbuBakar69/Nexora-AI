"use client";

import React, { useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { QuotaQuoteCalculator, CustomerQuote } from "@/components/dashboard/quota-quote-calculator";
import { createClient } from "@/utils/supabase/client";
import { CreditCard, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import { SadaPayCheckoutModal } from "@/components/dashboard/sadapay-checkout-modal";

export default function BillingPage() {
  const [currentPlan, setCurrentPlan] = useState<string>("No Active Plan");
  const [planStatus, setPlanStatus] = useState<string>("Unpaid");
  const [accessRequests, setAccessRequests] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [billingNotice, setBillingNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isSadaPayModalOpen, setIsSadaPayModalOpen] = useState<boolean>(false);

  const fetchBillingState = async () => {
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const nowIso = new Date().toISOString();
        const [{ data: sub }, { data: activeQuotas }, { data: reqs }, { data: txs }] = await Promise.all([
          supabase
            .from("subscriptions")
            .select("plan, status, current_period_end")
            .eq("status", "active")
            .gt("current_period_end", nowIso)
            .maybeSingle(),
          supabase
            .from("quota_allocations")
            .select("tokens_allocated, period_end")
            .gt("period_end", nowIso),
          supabase
            .from("access_requests")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(10),
          supabase
            .from("payment_transactions")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(20),
        ]);

        const totalAllocated = (activeQuotas || []).reduce(
          (sum, q) => sum + Math.max(0, Number(q.tokens_allocated || 0)),
          0
        );

        if (sub?.plan) {
          setCurrentPlan(`${sub.plan.charAt(0).toUpperCase() + sub.plan.slice(1)} Tier`);
          setPlanStatus(sub.status || "Active");
        } else if (totalAllocated > 0) {
          setCurrentPlan("Allocated Quota");
          setPlanStatus("Active");
        } else {
          setCurrentPlan("No Active Plan");
          const hasPending = (txs || []).some(
            (t) => t.status === "pending_verification" || t.status === "pending"
          );
          setPlanStatus(hasPending ? "Pending Approval" : "Unpaid");
        }
        if (reqs) setAccessRequests(reqs);
        if (txs) setTransactions(txs);
      }
    } catch {
      // Handled cleanly
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paymentParam = params.get("payment");
    if (paymentParam === "success") {
      setBillingNotice({
        type: "success",
        text: "Checkout completed. Payment confirmation and quota activation update automatically via gateway webhook.",
      });
    } else if (paymentParam === "canceled" || paymentParam === "failed") {
      setBillingNotice({
        type: "error",
        text: `Payment was ${paymentParam}. No funds were settled.`,
      });
    }

    fetchBillingState();
  }, []);

  const handleQuoteRequested = async (quote: CustomerQuote) => {
    setBillingNotice(null);
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("organization_id")
        .eq("id", user.id)
        .maybeSingle();

      if (profile?.organization_id) {
        const { data: newReq, error } = await supabase
          .from("access_requests")
          .insert({
            organization_id: profile.organization_id,
            user_id: user.id,
            requested_plan: quote.recommendedPlan,
            requested_tokens: quote.monthlyTokens,
            estimated_cost_pkr: quote.estimatedCostPkr,
            business_justification: `Customer quote submission: ${quote.monthlyTokens.toLocaleString()} tokens, ${quote.monthlyVideoSeconds}s Veo video (₨${quote.estimatedCostPkr.toLocaleString()} PKR/mo).`,
            status: "pending",
          })
          .select()
          .single();

        if (error) {
          setBillingNotice({
            type: "error",
            text: `Could not submit quote request: ${error.message}`,
          });
          return;
        }

        if (newReq) {
          setAccessRequests([newReq, ...accessRequests]);
          setBillingNotice({
            type: "success",
            text: "Quota & tier request submitted for admin review.",
          });
        }
      }
    } catch {
      setBillingNotice({
        type: "error",
        text: "Unexpected error submitting quota request.",
      });
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
      <DashboardHeader
        title="Billing &amp; Quotas"
        subtitle="Manage plan quotas, commercial pricing calculators, and payment receipts"
      />

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
        {billingNotice && (
          <div
            className={`p-4 rounded-2xl border text-xs ${billingNotice.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-700"
              }`}
          >
            {billingNotice.text}
          </div>
        )}

        {/* Current Plan Overview Card */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs font-medium text-slate-400">
                  Current Subscription
                </span>
                  <span
                    className={`text-[10px] rounded-full border px-2.5 py-0.5 font-semibold ${planStatus.toLowerCase() === "active"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : planStatus.toLowerCase().includes("pending")
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                  >
                    {planStatus.toUpperCase()}
                  </span>
              </div>
              <h2 className="text-xl font-semibold text-[#111111]">
                {currentPlan}
              </h2>
              <p className="text-xs text-slate-500 mt-1 max-w-lg">
                Provides edge routing through the Nexora Anycast Gateway. High-throughput rate limits and multi-model proxy access.
              </p>
            </div>

            <div className="sm:text-right">
              <span className="text-[11px] text-slate-400 block">
                Billing Frequency
              </span>
              <span className="text-sm font-semibold text-[#111111]">
                Monthly Recurring
              </span>
            </div>
          </div>
        </div>

        {/* Commercial Payment Gateway Card */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#02AAB0] text-white flex items-center justify-center font-bold text-base shrink-0 shadow-sm">
                SP
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold text-[#111111]">
                    Safepay, PayFast &amp; SadaPay Checkout
                  </h3>
                  <span className="text-[10px] rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 font-semibold">
                    Active Rail
                  </span>
                </div>
                <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
                  Accepting direct settlements via Safepay 3DS cards, PayFast 1Link / mobile wallets, SadaPay Mastercard debit cards, and Raast instant transfers with instant quota provisioning.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsSadaPayModalOpen(true)}
              className="inline-flex items-center justify-center rounded-full bg-[#E35D3E] hover:bg-[#cf5134] text-white text-xs font-semibold h-10 px-5 shrink-0 shadow-xs transition-colors cursor-pointer"
            >
              <span>Launch Instant Checkout</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </button>
          </div>

          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>State Bank Regulated Rails</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#02AAB0] shrink-0" />
              <span>Mastercard 3D Secure Protection</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#E35D3E] shrink-0" />
              <span>Instant Token Quota Allocation</span>
            </div>
          </div>
        </div>

        {/* Multi-modality Quota & Quote Calculator */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#111111]">
              Customer Quote &amp; Capacity Estimator
            </span>
            <span className="text-xs text-slate-400">
              LLM Tokens • Google Veo Video • Images
            </span>
          </div>

          <QuotaQuoteCalculator onRequestQuota={handleQuoteRequested} />
        </div>

        {/* Past Access Requests / Quota Approvals */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
          <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#111111]">
                Access &amp; Quota Requests
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Audit trail of requested tier expansions and admin approvals
              </p>
            </div>
            <span className="text-xs text-slate-400">
              Total: {accessRequests.length}
            </span>
          </div>

          {accessRequests.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              No custom quota requests submitted yet. Use the calculator above to request capacity.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 pt-2">
              {accessRequests.map((req) => (
                <div key={req.id} className="py-3.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#111111]">
                        {req.requested_plan.toUpperCase()} Tier
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${req.status === "approved"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : req.status === "rejected"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}>
                        {req.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {req.business_justification || "Standard quota inquiry"}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400">
                    {new Date(req.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Clean Production Invoicing Section */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-6">
          <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#111111]">
              Billing History &amp; Receipts
            </h3>
            <span className="text-xs text-emerald-600 font-semibold">
              Receipts ({transactions.length})
            </span>
          </div>

          {transactions.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              No invoices or payment transactions recorded yet for this billing cycle.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 pt-2">
              {transactions.map((tx) => (
                <div key={tx.id} className="py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#111111]">{tx.plan}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${tx.status === "paid"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : tx.status === "pending_verification"
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : tx.status === "failed" || tx.status === "canceled"
                              ? "bg-rose-50 text-rose-700 border-rose-200"
                              : "bg-slate-100 text-slate-600 border-slate-200"
                          }`}
                      >
                        {String(tx.status).replace("_", " ").toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {tx.method} • Ref: {tx.reference_code || tx.tracker_id || tx.id.slice(0, 8)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#111111]">
                      ₨{Number(tx.amount_pkr).toLocaleString()} PKR
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {new Date(tx.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Pakistan Commercial Checkout Modal */}
      <SadaPayCheckoutModal
        isOpen={isSadaPayModalOpen}
        onClose={() => setIsSadaPayModalOpen(false)}
        planName={currentPlan}
        amountPkr={currentPlan.toLowerCase().includes("growth") ? 69720 : 13720}
        amountUsd={currentPlan.toLowerCase().includes("growth") ? 249 : 49}
        tokensAllocated={currentPlan.toLowerCase().includes("growth") ? 75_000_000 : 10_000_000}
        onPaymentSuccess={() => {
          fetchBillingState();
        }}
      />
    </div>
  );
}
