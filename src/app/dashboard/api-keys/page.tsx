"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ApiKeyModal } from "@/components/dashboard/api-key-modal";
import { ApiKey } from "@/types";
import { formatDate } from "@/lib/utils";
import { Plus, Key, Shield, Lock, ArrowRight, Clock } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [canCreateKeys, setCanCreateKeys] = useState(false);
  const [hasPendingPayment, setHasPendingPayment] = useState(false);
  const [planLabel, setPlanLabel] = useState("No Active Plan");
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    async function loadKeys() {
      setIsLoading(true);
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          const nowIso = new Date().toISOString();
          const [
            { data },
            { data: activeSub },
            { data: activeQuotas },
            { data: pendingTx },
            { data: adminRole },
          ] = await Promise.all([
            supabase
              .from("api_keys")
              .select("*")
              .order("created_at", { ascending: false }),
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
              .from("payment_transactions")
              .select("id, status")
              .in("status", ["pending_verification", "pending"])
              .limit(1)
              .maybeSingle(),
            supabase
              .from("user_roles")
              .select("role")
              .eq("user_id", user.id)
              .eq("role", "admin")
              .maybeSingle(),
          ]);

          const allocated = (activeQuotas || []).reduce(
            (sum, q) => sum + Math.max(0, Number(q.tokens_allocated || 0)),
            0
          );
          const isAdmin = Boolean(adminRole);
          const hasSub = Boolean(activeSub?.plan);

          setCanCreateKeys(isAdmin || hasSub || allocated > 0);
          setHasPendingPayment(Boolean(pendingTx));
          setPlanLabel(
            hasSub && activeSub?.plan
              ? `${activeSub.plan.charAt(0).toUpperCase() + activeSub.plan.slice(1)} Tier`
              : allocated > 0
                ? "Allocated Quota"
                : "No Active Plan"
          );

          if (data && data.length > 0) {
            setKeys(
              data.map((k) => ({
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
              }))
            );
          } else {
            setKeys([]);
          }
        }
      } catch {
        setKeys([]);
      } finally {
        setIsLoading(false);
      }
    }

    loadKeys();
  }, []);

  const handleKeyCreated = (newKey: ApiKey) => {
    setKeys([newKey, ...keys]);
  };

  const handleRevoke = async (id: string) => {
    if (confirm("Are you sure you want to revoke this API key? This action is immediate and cannot be undone.")) {
      setActionError(null);
      try {
        const supabase = createClient();
        const { error } = await supabase
          .from("api_keys")
          .update({ status: "revoked", updated_at: new Date().toISOString() })
          .eq("id", id);

        if (error) {
          setActionError(error.message);
          return;
        }

        setKeys(
          keys.map((k) => (k.id === id ? { ...k, status: "revoked" as const } : k))
        );
      } catch {
        setActionError("Failed to revoke API key. Please try again.");
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans">
      <DashboardHeader
        title="API Credentials"
        subtitle="Provision, rotate, and revoke customer keys for the Nexora Gateway"
        actionButton={
          !isLoading &&
      (canCreateKeys ? (
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full bg-[#E35D3E] hover:bg-[#cf5134] text-white px-4 py-2 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Create API Key</span>
      </button>
      ) : (
      <Link
        href="/dashboard/billing"
        className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] hover:bg-slate-800 text-white px-4 py-2 text-xs font-semibold shadow-xs transition-colors"
      >
        <span>Buy API Plan</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
      ))
        }
      />

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
        {actionError && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {actionError}
          </div>
        )}

        {/* Active Plan Gate Notice when Unpaid */}
        {!isLoading && !canCreateKeys && (
          <div className="p-5 rounded-2xl bg-amber-50/90 border border-amber-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-full bg-amber-100 border border-amber-300/70 text-amber-800 flex items-center justify-center shrink-0">
                {hasPendingPayment ? (
                  <Clock className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-slate-900">
                  {hasPendingPayment
                    ? "Payment Verification Pending"
                    : "API Key Generation Locked — Plan Required"}
                </h4>
                <p className="text-slate-600 mt-0.5 leading-relaxed max-w-2xl">
                  {hasPendingPayment
                    ? "We received your payment submission. Once an administrator approves it (or your gateway webhook confirms settlement), API key generation will unlock automatically."
                    : `Your workspace (${planLabel}) currently has 0 allocated tokens. Purchase a Starter, Growth, or Enterprise plan in Billing & Quotas before generating secret API keys.`}
                </p>
              </div>
            </div>

            <Link
              href="/dashboard/billing"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E35D3E] hover:bg-[#cf5134] text-white text-xs font-semibold px-4 py-2.5 shrink-0 shadow-xs transition-colors"
            >
              <span>{hasPendingPayment ? "View Payment Status" : "Purchase API Plan"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
        {/* Security Standard Notice */}
        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <h4 className="font-semibold text-slate-900">
              Edge Security &amp; Key Governance
            </h4>
            <p className="text-slate-500 mt-0.5 leading-relaxed">
              Your secret keys are hashed using salted SHA-256 before storage. Raw secrets are revealed strictly once upon creation. Never commit credentials to version control.
            </p>
          </div>
        </div>

        {/* API Keys Table */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#111111]">
              Provisioned Keys ({keys.length})
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              SHA-256 salted hash
            </span>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-xs text-slate-400">
              Loading edge credentials from database...
            </div>
          ) : keys.length === 0 ? (
            <div className="py-16 px-4 text-center flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F7FA] flex items-center justify-center text-slate-400 mb-3">
                {canCreateKeys ? <Key className="w-5 h-5" /> : <Lock className="w-5 h-5 text-amber-600" />}
              </div>
              <h3 className="text-sm font-semibold text-[#111111]">
                {canCreateKeys
                  ? "No API Credentials Provisioned Yet"
                  : "Purchase an API Plan to Generate Keys"}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mt-1 mb-6 leading-relaxed">
                {canCreateKeys
                  ? "Generate an API key to connect your application to Gemini, Veo, Claude, and GPT models via the Nexora Anycast Edge Router."
                  : hasPendingPayment
                    ? "Your payment is pending confirmation. Once approved, you can return here to provision secret API keys."
                    : "Customers must have an active plan or allocated token quota before generating live API credentials."}
              </p>
              {canCreateKeys ? (
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E35D3E] hover:bg-[#cf5134] text-white text-xs font-semibold px-5 py-2.5 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Provision Your First API Key
                </button>
              ) : (
                <Link
                  href="/dashboard/billing"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E35D3E] hover:bg-[#cf5134] text-white text-xs font-semibold px-5 py-2.5 transition-colors"
                >
                  <span>{hasPendingPayment ? "Check Billing Status" : "Buy API Plan"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAFBFC] border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="py-3 px-6">Key Identifier</th>
                    <th className="py-3 px-6">Key Prefix</th>
                    <th className="py-3 px-6">Permissions</th>
                    <th className="py-3 px-6">Rate Limit</th>
                    <th className="py-3 px-6">Created</th>
                    <th className="py-3 px-6">Status</th>
                    <th className="py-3 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {keys.map((key) => (
                    <tr key={key.id} className="hover:bg-[#FAFAFC] transition-colors">
                      <td className="py-3.5 px-6 font-semibold text-slate-900">
                        {key.name}
                      </td>
                      <td className="py-3.5 px-6 font-mono text-[11px] text-slate-600">
                        <span className="px-2.5 py-1 rounded-lg bg-[#F7F7FA] border border-slate-200/70">
                          {key.maskedKey}
                        </span>
                      </td>
                      <td className="py-3.5 px-6">
                        <div className="flex flex-wrap gap-1">
                          {key.permissions.slice(0, 2).map((perm) => (
                            <span key={perm} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-sky-50 text-sky-700 border border-sky-200">
                              {perm}
                            </span>
                          ))}
                          {key.permissions.length > 2 && (
                            <span className="text-[10px] text-slate-400">
                              +{key.permissions.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-6 font-mono text-[11px] text-slate-800">
                        {key.rateLimitRpm} RPM
                      </td>
                      <td className="py-3.5 px-6 text-slate-400 text-[11px]">
                        {formatDate(key.createdAt)}
                      </td>
                      <td className="py-3.5 px-6">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${key.status === "active"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-rose-50 text-rose-700 border-rose-200"
                            }`}
                        >
                          {key.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        {key.status === "active" ? (
                          <button
                            type="button"
                            onClick={() => handleRevoke(key.id)}
                            className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-full px-3 py-1 font-semibold cursor-pointer transition-colors"
                          >
                            Revoke
                          </button>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">
                            Revoked
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <ApiKeyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onKeyCreated={handleKeyCreated}
      />
    </div>
  );
}
