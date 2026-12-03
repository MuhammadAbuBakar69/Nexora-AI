import crypto from "node:crypto";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { createAdminClient, hasSupabaseSecretKey } from "@/lib/supabase/admin";

export interface EnsureOrganizationResult {
  organizationId: string | null;
  created: boolean;
  error?: string;
}

/**
 * Generates a DB-compliant organization slug matching `^[a-z0-9]+(-[a-z0-9]+)*$`.
 */
export function buildWorkspaceSlug(
  email: string | undefined,
  userId: string,
  extraSuffix = ""
): string {
  const localPart = (email ?? "").split("@")[0] ?? "";
  const cleanedBase = localPart
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const base = cleanedBase || "workspace";
  const shortId = userId.replace(/-/g, "").slice(0, 6).toLowerCase() || "nexora";
  const cleanExtra = extraSuffix
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 8);

  return cleanExtra ? `${base}-${shortId}-${cleanExtra}` : `${base}-${shortId}`;
}

/**
 * Resolves a human-readable workspace name within the 1-120 char DB limit.
 */
export function buildWorkspaceName(
  user: User,
  existingFullName?: string | null
): string {
  const metaName =
    typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name.trim()
      : typeof user.user_metadata?.name === "string"
        ? user.user_metadata.name.trim()
        : "";
  const localPart = (user.email ?? "").split("@")[0]?.trim() ?? "";
  const displayName = existingFullName?.trim() || metaName || localPart || "Developer";
  return `${displayName.slice(0, 108)}'s Workspace`;
}

/**
 * Returns the signed-in user's organization_id, automatically provisioning a
 * personal organization, profile link, and default role via the admin client
 * when a legacy/untriggered account has no workspace yet.
 */
export async function ensureUserOrganization(
  user: User,
  supabase: SupabaseClient
): Promise<EnsureOrganizationResult> {
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("organization_id")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.organization_id) {
    return { organizationId: profile.organization_id, created: false };
  }

  if (!hasSupabaseSecretKey()) {
    return {
      organizationId: null,
      created: false,
      error:
        profileError?.message ||
        "Organization workspace not found for this account. Server auto-provisioning requires SUPABASE_SECRET_KEY in .env.local.",
    };
  }

  const admin = createAdminClient();
  const { data: adminProfile, error: adminProfileError } = await admin
    .from("profiles")
    .select("id, organization_id, full_name, email")
    .eq("id", user.id)
    .maybeSingle();

  if (adminProfileError) {
    return {
      organizationId: null,
      created: false,
      error: adminProfileError.message,
    };
  }

  if (adminProfile?.organization_id) {
    return { organizationId: adminProfile.organization_id, created: false };
  }

  const orgName = buildWorkspaceName(user, adminProfile?.full_name);
  let slug = buildWorkspaceSlug(user.email, user.id);

  let orgInsert = await admin
    .from("organizations")
    .insert({ name: orgName, slug, plan: "growth" })
    .select("id")
    .single();

  if (orgInsert.error?.code === "23505") {
    slug = buildWorkspaceSlug(user.email, user.id, crypto.randomBytes(2).toString("hex"));
    orgInsert = await admin
      .from("organizations")
      .insert({ name: orgName, slug, plan: "growth" })
      .select("id")
      .single();
  }

  if (orgInsert.error || !orgInsert.data?.id) {
    return {
      organizationId: null,
      created: false,
      error: orgInsert.error?.message || "Failed to provision workspace organization.",
    };
  }

  const organizationId = orgInsert.data.id;
  const resolvedFullName =
    adminProfile?.full_name?.trim() ||
    (typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name.trim()
      : "") ||
    (typeof user.user_metadata?.name === "string" ? user.user_metadata.name.trim() : "") ||
    (user.email?.split("@")[0]?.trim() ?? null);

  const { error: upsertError } = await admin.from("profiles").upsert(
    {
      id: user.id,
      organization_id: organizationId,
      email: adminProfile?.email || user.email || `${slug}@nexora.local`,
      full_name: resolvedFullName,
    },
    { onConflict: "id" }
  );

  if (upsertError) {
    // Clean up newly created org if profile linking failed; re-check for concurrent creation.
    await admin.from("organizations").delete().eq("id", organizationId);
    const { data: retryProfile } = await admin
      .from("profiles")
      .select("organization_id")
      .eq("id", user.id)
      .maybeSingle();

    if (retryProfile?.organization_id) {
      return { organizationId: retryProfile.organization_id, created: false };
    }

    return {
      organizationId: null,
      created: false,
      error: upsertError.message,
    };
  }

  const { data: existingRoles } = await admin
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id);

  if (!existingRoles || existingRoles.length === 0) {
    await admin
      .from("user_roles")
      .insert({ user_id: user.id, role: "customer" });
  }

  return { organizationId, created: true };
}
