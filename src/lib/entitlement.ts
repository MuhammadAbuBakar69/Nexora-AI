import type { SupabaseClient } from "@supabase/supabase-js";
import { inferPlanTier, PLAN_CATALOG, type PlanTier } from "@/lib/payments";

export interface WorkspaceEntitlement {
  canCreateKeys: boolean;
  isAdmin: boolean;
  hasActiveSubscription: boolean;
  allocatedTokens: number;
  activeKeyCount: number;
  maxActiveKeys: number | null;
  hasPendingPayment: boolean;
  planTier: PlanTier | null;
  planLabel: string;
  reason?: string;
}

const MAX_KEYS_BY_TIER: Record<PlanTier, number | null> = {
  starter: 3,
  growth: 25,
  enterprise: null,
};

/**
 * Evaluates whether a signed-in user/organization is entitled to create new
 * Nexora API keys based on active subscriptions, positive token allocations,
 * and plan key limits.
 */
export async function getWorkspaceApiEntitlement(
  supabase: SupabaseClient,
  organizationId: string,
  userId: string
): Promise<WorkspaceEntitlement> {
  const nowIso = new Date().toISOString();

  const [
    { data: adminRole },
    { data: activeSub },
    { data: activeQuotas },
    { data: pendingTx },
    { count: activeKeyCount },
  ] = await Promise.all([
    supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .maybeSingle(),
    supabase
      .from("subscriptions")
      .select("plan, status, current_period_end")
      .eq("organization_id", organizationId)
      .eq("status", "active")
      .gt("current_period_end", nowIso)
      .maybeSingle(),
    supabase
      .from("quota_allocations")
      .select("tokens_allocated, period_end")
      .eq("organization_id", organizationId)
      .gt("period_end", nowIso),
    supabase
      .from("payment_transactions")
      .select("id, status")
      .eq("organization_id", organizationId)
      .in("status", ["pending_verification", "pending"])
      .limit(1)
      .maybeSingle(),
    supabase
      .from("api_keys")
      .select("id", { count: "exact", head: true })
      .eq("organization_id", organizationId)
      .eq("status", "active"),
  ]);

  const isAdmin = Boolean(adminRole);
  const hasActiveSubscription = Boolean(activeSub?.plan);
  const allocatedTokens = (activeQuotas || []).reduce(
    (sum, row) => sum + Math.max(0, Number(row.tokens_allocated || 0)),
    0
  );
  const hasPendingPayment = Boolean(pendingTx);
  const currentKeyCount = activeKeyCount ?? 0;

  const planTier = hasActiveSubscription && activeSub?.plan
    ? inferPlanTier(activeSub.plan)
    : null;
  const planLabel = planTier
    ? `${PLAN_CATALOG[planTier].label} Tier`
    : allocatedTokens > 0
      ? "Allocated Quota"
      : "No Active Plan";
  const maxActiveKeys = isAdmin
    ? null
    : planTier
      ? MAX_KEYS_BY_TIER[planTier]
      : null;

  const hasPaidOrAllocatedAccess =
    isAdmin || hasActiveSubscription || allocatedTokens > 0;

  if (!hasPaidOrAllocatedAccess) {
    return {
      canCreateKeys: false,
      isAdmin,
      hasActiveSubscription,
      allocatedTokens,
      activeKeyCount: currentKeyCount,
      maxActiveKeys,
      hasPendingPayment,
      planTier,
      planLabel,
      reason: hasPendingPayment
        ? "Your payment is awaiting verification. API key creation will unlock once your plan is activated."
        : "You need an active API plan or allocated token quota before generating API keys. Please purchase a plan in Billing & Quotas.",
    };
  }

  if (maxActiveKeys !== null && currentKeyCount >= maxActiveKeys) {
    return {
      canCreateKeys: false,
      isAdmin,
      hasActiveSubscription,
      allocatedTokens,
      activeKeyCount: currentKeyCount,
      maxActiveKeys,
      hasPendingPayment,
      planTier,
      planLabel,
      reason: `Your ${planLabel} supports up to ${maxActiveKeys} active API keys. Revoke an unused key or upgrade in Billing & Quotas.`,
    };
  }

  return {
    canCreateKeys: true,
    isAdmin,
    hasActiveSubscription,
    allocatedTokens,
    activeKeyCount: currentKeyCount,
    maxActiveKeys,
    hasPendingPayment,
    planTier,
    planLabel,
  };
}
