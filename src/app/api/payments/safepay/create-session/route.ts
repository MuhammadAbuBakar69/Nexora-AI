import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { ensureUserOrganization } from "@/lib/supabase/workspace";
import { inferPlanTier, PLAN_CATALOG } from "@/lib/payments";

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Please sign in to initiate checkout." }, { status: 401 });
    }

    const cleanEnv = (val?: string) => val?.trim().replace(/^["']|["']$/g, "");
    const apiKey = cleanEnv(process.env.SAFEPAY_API_KEY);
    const secretKey = cleanEnv(process.env.SAFEPAY_SECRET_KEY);
    const env = cleanEnv(process.env.SAFEPAY_ENV)?.toLowerCase() === "production" ? "production" : "sandbox";

    if (!apiKey || !secretKey) {
      const locationHint = process.env.VERCEL
        ? "Vercel Project Settings -> Environment Variables (and redeploy)"
        : ".env.local (and restart your dev server)";
      return NextResponse.json(
        {
          code: "GATEWAY_NOT_CONFIGURED",
          error: `Safepay API keys are not configured yet. Add SAFEPAY_API_KEY and SAFEPAY_SECRET_KEY in ${locationHint} to enable live/sandbox card & Raast checkout.`,
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const planName = typeof body?.planName === "string" ? body.planName.trim() : "Growth Tier";
    const amountPkr = Math.round(Number(body?.amountPkr || 0));
    const amountUsd = body?.amountUsd ? Number(body.amountUsd) : null;
    const tier = inferPlanTier(planName);
    const tokensAllocated = Number(body?.tokensAllocated || PLAN_CATALOG[tier].tokens);

    if (!Number.isFinite(amountPkr) || amountPkr < 100) {
      return NextResponse.json(
        { error: "Minimum payable amount is ₨100 PKR." },
        { status: 400 }
      );
    }

    const { organizationId, error: workspaceError } = await ensureUserOrganization(
      user,
      supabase
    );

    if (workspaceError || !organizationId) {
      return NextResponse.json(
        { error: workspaceError || "Workspace organization not found for your account." },
        { status: 400 }
      );
    }

    const profile = { organization_id: organizationId };

    const apiBase =
      env === "production"
        ? "https://api.getsafepay.com"
        : "https://sandbox.api.getsafepay.com";

    // Step 1: Initialize Payments 2.0 tracker session (/order/v1/init was retired with 404).
    // Safepay's v3 session API expects amounts in the lowest currency denomination (paisas for PKR).
    const [initRes, passportRes] = await Promise.all([
      fetch(`${apiBase}/order/payments/v3/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-SFPY-MERCHANT-SECRET": secretKey,
        },
        body: JSON.stringify({
          merchant_api_key: apiKey,
          intent: "CYBERSOURCE",
          mode: "payment",
          currency: "PKR",
          amount: amountPkr * 100,
          metadata: {
            plan: planName,
            tier,
          },
        }),
      }),
      fetch(`${apiBase}/client/passport/v1/token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-SFPY-MERCHANT-SECRET": secretKey,
        },
      }),
    ]);

    const initData = await initRes.json().catch(() => null);
    const passportData = await passportRes.json().catch(() => null);
    const tracker: string | undefined =
      initData?.data?.tracker?.token || initData?.data?.token;
    const tbt: string | undefined =
      typeof passportData?.data === "string"
        ? passportData.data
        : passportData?.data?.token;

    if (!initRes.ok || !tracker) {
      const errorList = Array.isArray(initData?.status?.errors)
        ? initData.status.errors
            .map((item: unknown) =>
              typeof item === "string"
                ? item
                : typeof item === "object" && item && "message" in item
                  ? String((item as { message: unknown }).message)
                  : JSON.stringify(item)
            )
            .filter(Boolean)
            .join("; ")
        : "";
      const detail = [initData?.status?.message, errorList].filter(Boolean).join(" — ");
      return NextResponse.json(
        {
          error:
            detail ||
            `Safepay rejected the checkout initialization request (HTTP ${initRes.status}).`,
        },
        { status: 502 }
      );
    }

    if (!passportRes.ok || !tbt) {
      return NextResponse.json(
        {
          error: `Safepay rejected client session authentication (HTTP ${passportRes.status}).`,
        },
        { status: 502 }
      );
    }

    const { data: tx, error: txError } = await supabase
      .from("payment_transactions")
      .insert({
        organization_id: profile.organization_id,
        user_id: user.id,
        gateway: "safepay",
        method: "Safepay Checkout (Card / SadaPay / Raast)",
        plan: planName,
        amount_pkr: amountPkr,
        amount_usd: amountUsd,
        tokens_allocated: tokensAllocated,
        tracker_id: tracker,
        status: "pending",
        metadata: { env },
      })
      .select("id")
      .single();

    if (txError || !tx) {
      return NextResponse.json(
        { error: txError?.message || "Failed to record pending checkout." },
        { status: 500 }
      );
    }

    const origin = new URL(request.url).origin;
    const redirectUrl = `${origin}/dashboard/billing?payment=success&tracker=${encodeURIComponent(tracker)}`;
    const cancelUrl = `${origin}/dashboard/billing?payment=canceled&tracker=${encodeURIComponent(tracker)}`;

    const checkoutBase =
      env === "production"
        ? "https://getsafepay.com/embedded/"
        : "https://sandbox.api.getsafepay.com/embedded/";

    const checkoutParams = new URLSearchParams({
      environment: env,
      tracker,
      tbt,
      source: "hosted",
      order_id: tx.id,
      redirect_url: redirectUrl,
      cancel_url: cancelUrl,
    });

    const checkoutUrl = `${checkoutBase}?${checkoutParams.toString()}`;

    return NextResponse.json({
      checkoutUrl,
      tracker,
      transactionId: tx.id,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to initialize Safepay session." },
      { status: 500 }
    );
  }
}
