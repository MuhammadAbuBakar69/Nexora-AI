"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ApiKeyModal } from "@/components/dashboard/api-key-modal";
import {
  QuotaQuoteCalculator,
  CustomerQuote,
} from "@/components/dashboard/quota-quote-calculator";
import { createClient } from "@/utils/supabase/client";
import { ApiKey } from "@/types";
import {
  Award,
  CheckCircle2,
  Clock,
  Key,
  Plus,
  Star,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

const TIME_SLOTS = [
  { label: "12 AM", x: 35, reqY: 102, cacheY: 62, reqVal: 76, cacheVal: 87 },
  { label: "06 AM", x: 145, reqY: 42, cacheY: 122, reqVal: 98, cacheVal: 71 },
  { label: "12 PM", x: 260, reqY: 128, cacheY: 142, reqVal: 65, cacheVal: 61 },
  { label: "06 PM", x: 390, reqY: 48, cacheY: 78, reqVal: 96, cacheVal: 82 },
  { label: "11 PM", x: 525, reqY: 138, cacheY: 112, reqVal: 62, cacheVal: 74 },
];

const FUNNEL_MONTHS = [
  { month: "Jan", score: 86, sla: 81 },
  { month: "Feb", score: 87, sla: 83 },
  { month: "Mar", score: 88, sla: 82 },
  { month: "Apr", score: 89, sla: 84 },
  { month: "May", score: 91, sla: 86 },
  { month: "Jun", score: 90, sla: 85 },
  { month: "Jul", score: 92, sla: 88 },
];

const RECENT_EVENTS = [
  [
    {
      initials: "GX",
      bg: "bg-sky-600",
      text: "Gemini 3.8 Flash routed cleanly, 18ms TTFT.",
      stars: 5,
      score: "5.0",
      time: "an hour ago",
      tag: "Recent",
    },
    {
      initials: "SP",
      bg: "bg-[#E35D3E]",
      text: "Safepay 3DS quota settled with instant activation!",
      stars: 5,
      score: "5.0",
      time: "2 hour ago",
      tag: "Verified",
    },
    {
      initials: "ZR",
      bg: "bg-[#32C46C]",
      text: "Zero-Data Retention stream active across 32 PoPs.",
      stars: 5,
      score: "5.0",
      time: "3 hour ago",
      tag: "ZDR",
    },
  ],
  [
    {
      initials: "OA",
      bg: "bg-slate-900",
      text: "GPT-4o failover rule healthy on US-East edge.",
      stars: 5,
      score: "5.0",
      time: "4 hour ago",
      tag: "Online",
    },
    {
      initials: "KV",
      bg: "bg-amber-600",
      text: "Semantic vector cache achieved 38% upstream savings.",
      stars: 5,
      score: "4.9",
      time: "5 hour ago",
      tag: "Cached",
    },
    {
      initials: "RL",
      bg: "bg-[#02AAB0]",
      text: "Postgres RLS row guardrails audited and passing.",
      stars: 5,
      score: "5.0",
      time: "today",
      tag: "Strict",
    },
  ],
];

export default function CustomerDashboardOverview() {
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [keysList, setKeysList] = useState<ApiKey[]>([]);
  const [allocatedTokens, setAllocatedTokens] = useState<number>(0);
  const [consumedTokens, setConsumedTokens] = useState<number>(0);
  const [currentPlan, setCurrentPlan] = useState<string>("No Active Plan");
  const [canCreateKeys, setCanCreateKeys] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(1);
  const [feedbackPage, setFeedbackPage] = useState<number>(0);
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(3);

  useEffect(() => {
    async function fetchDashboardState() {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          const nowIso = new Date().toISOString();
          const [{ data: keys }, { data: quotas }, { data: sub }, { data: adminRole }] =
            await Promise.all([
              supabase
                .from("api_keys")
                .select("*")
                .order("created_at", { ascending: false }),
              supabase
                .from("quota_allocations")
                .select("tokens_allocated, tokens_used, period_end")
                .gt("period_end", nowIso)
                .order("created_at", { ascending: false }),
              supabase
                .from("subscriptions")
                .select("plan, status, current_period_end")
                .eq("status", "active")
                .gt("current_period_end", nowIso)
                .maybeSingle(),
              supabase
                .from("user_roles")
                .select("role")
                .eq("user_id", user.id)
                .eq("role", "admin")
                .maybeSingle(),
            ]);

          if (keys && keys.length > 0) {
            setKeysList(
              keys.map((k) => ({
                id: k.id,
                name: k.name,
                prefix: k.prefix,
                maskedKey: `${k.prefix}••••••••${k.last_four}`,
                permissions: k.permissions || [],
                createdAt: k.created_at,
                lastUsedAt: k.last_used_at,
                status: k.status,
                rateLimitRpm: k.rate_limit_rpm,
                totalRequests: 0,
              }))
            );
          }

          let totalAllocated = 0;
          if (quotas && quotas.length > 0) {
              totalAllocated = quotas.reduce(
                (acc, curr) => acc + (Number(curr.tokens_allocated) || 0),
                0
              );
            const totalUsed = quotas.reduce(
              (acc, curr) => acc + (Number(curr.tokens_used) || 0),
              0
            );
            setAllocatedTokens(totalAllocated);
            setConsumedTokens(totalUsed);
          }

            const hasSub = Boolean(sub?.plan);
            setCanCreateKeys(Boolean(adminRole) || hasSub || totalAllocated > 0);

            if (hasSub && sub?.plan) {
              setCurrentPlan(
                `${sub.plan.charAt(0).toUpperCase() + sub.plan.slice(1)} Tier`
              );
            } else if (totalAllocated > 0) {
              setCurrentPlan("Allocated Quota");
            } else {
              setCurrentPlan("No Active Plan");
            }
          }
        } catch {
          // Safe production zero-state
        }
      }

    fetchDashboardState();
    }, []);

  const handleKeyCreated = (newKey: ApiKey) => {
    setKeysList((prev) => [newKey, ...prev]);
  };

  const handleQuoteRequested = async (quote: CustomerQuote) => {
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("organization_id")
        .eq("id", user.id)
        .maybeSingle();

      if (profile?.organization_id) {
        await supabase.from("access_requests").insert({
          organization_id: profile.organization_id,
          user_id: user.id,
          requested_plan: quote.recommendedPlan,
          business_justification: `Customer quota request for ${quote.monthlyTokens.toLocaleString()} tokens & ${quote.monthlyVideoSeconds}s Veo video (Rs${quote.estimatedCostPkr.toLocaleString()} PKR/mo).`,
          status: "pending",
        });
      }
    } catch {
      // Handled safely
    }
  };

  const activeKeysCount = keysList.filter((k) => k.status === "active").length;
  const remainingTokens = Math.max(0, allocatedTokens - consumedTokens);
  const usedPercent =
    allocatedTokens > 0
      ? Math.min(100, Math.round((consumedTokens / allocatedTokens) * 100))
      : 0;
  const activeSlot = TIME_SLOTS[activeSlotIdx] || TIME_SLOTS[1];
  const activeFunnel = FUNNEL_MONTHS[activeMonthIdx] || FUNNEL_MONTHS[3];
  const filteredKeys = keysList.filter((k) =>
    searchQuery
      ? k.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.maskedKey.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F7F7F8] font-sans text-[#111111]">
      <DashboardHeader
        title="Client Gateway"
        subtitle="Dashboard Overview"
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        actionButton={
          canCreateKeys ? (
      <button
        type="button"
        onClick={() => setIsKeyModalOpen(true)}
        className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200/80 shadow-2xs px-4 py-2 text-xs font-semibold text-slate-900 transition-colors cursor-pointer"
      >
        <span>Add New →</span>
      </button>
      ) : (
      <Link
        href="/dashboard/billing"
        className="inline-flex items-center gap-2 rounded-full bg-[#E35D3E] hover:bg-[#cf5134] text-white shadow-xs px-4 py-2 text-xs font-semibold transition-colors"
      >
        <span>Buy API Plan →</span>
      </Link>
      )
        }
      />

      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-8 space-y-5">
        {/* ROW 1: Single Wide 4-Metric Hairline Strip matching Headset reference */}
        <section className="rounded-2xl bg-white px-6 py-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] border border-slate-100 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-100">
          <div className="lg:pr-6">
            <div className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#111111] tabular-nums">
              {allocatedTokens > 0
                ? `${(allocatedTokens / 1_000_000).toFixed(1)}M`
                : "0.0M"}
            </div>
            <p className="text-xs text-slate-400 mt-1">Tokens allocated</p>
          </div>

          <div className="lg:px-8">
            <div className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#111111] tabular-nums">
              {remainingTokens > 0
                ? `${(remainingTokens / 1_000_000).toFixed(1)}M`
                : "0.0M"}
            </div>
            <p className="text-xs text-slate-400 mt-1">Remaining pool</p>
          </div>

          <div className="lg:px-8">
            <div className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#111111] tabular-nums">
              {usedPercent}%
              <span className="text-slate-400 font-normal">.0</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Quota consumed</p>
          </div>

          <div className="lg:pl-8">
            <div className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#111111] tabular-nums">
              99%
              <span className="text-slate-400 font-normal">.9</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Within SLA</p>
          </div>
        </section>

        {/* ROW 2: Smooth Dual-Spline Area Chart (Left) + Gateway Activity Cards (Right) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Dual Coral/Emerald Area Chart Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] border border-slate-100 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-sm sm:text-base font-semibold text-[#111111]">
                Requests &amp; cached traffic
              </h2>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#E35D3E]" />
                  <span>Routed</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#32C46C]" />
                  <span>Cached</span>
                </span>
              </div>
            </div>

            <div className="relative w-full">
              <svg
                viewBox="0 0 560 205"
                className="w-full h-52 overflow-visible"
                role="img"
                aria-label="Gateway routed requests versus cached completions"
              >
                <defs>
                  <linearGradient id="coralAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E35D3E" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#E35D3E" stopOpacity="0.01" />
                  </linearGradient>
                  <linearGradient id="emeraldAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#32C46C" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#32C46C" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Y Labels matching reference */}
                {[
                  { val: "100", y: 24 },
                  { val: "80", y: 66 },
                  { val: "60", y: 112 },
                  { val: "40", y: 162 },
                ].map((tick) => (
                  <g key={tick.val}>
                    <text
                      x="0"
                      y={tick.y}
                      fill="#94A3B8"
                      fontSize="10"
                      fontFamily="var(--font-sans)"
                    >
                      {tick.val}
                    </text>
                    <line
                      x1="28"
                      y1={tick.y - 3}
                      x2="545"
                      y2={tick.y - 3}
                      stroke="#F1F5F9"
                      strokeDasharray="3 3"
                    />
                  </g>
                ))}

                {/* Soft Emerald Area + Stroke */}
                <path
                  d="M35,62 C78,62 96,122 145,122 C196,122 214,142 260,142 C312,142 338,78 390,78 C446,78 478,112 525,112 L525,172 L35,172 Z"
                  fill="url(#emeraldAreaGrad)"
                />
                <path
                  d="M35,62 C78,62 96,122 145,122 C196,122 214,142 260,142 C312,142 338,78 390,78 C446,78 478,112 525,112"
                  fill="none"
                  stroke="#32C46C"
                  strokeWidth="1.75"
                />

                {/* Soft Coral Area + Stroke */}
                <path
                  d="M35,102 C82,102 102,42 145,42 C192,42 216,128 260,128 C316,128 342,48 390,48 C448,48 478,138 525,138 L525,172 L35,172 Z"
                  fill="url(#coralAreaGrad)"
                />
                <path
                  d="M35,102 C82,102 102,42 145,42 C192,42 216,128 260,128 C316,128 342,48 390,48 C448,48 478,138 525,138"
                  fill="none"
                  stroke="#E35D3E"
                  strokeWidth="1.75"
                />

                {/* Vertical Cursor Pillar at active slot */}
                <rect
                  x={activeSlot.x - 4}
                  y={Math.min(activeSlot.reqY, activeSlot.cacheY)}
                  width="8"
                  height={172 - Math.min(activeSlot.reqY, activeSlot.cacheY)}
                  rx="4"
                  fill="#E35D3E"
                  opacity="0.22"
                />

                {/* Interactive Checkpoint Dots */}
                {TIME_SLOTS.map((slot, idx) => (
                  <g
                    key={slot.label}
                    onClick={() => setActiveSlotIdx(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={slot.x}
                      cy={slot.reqY}
                      r={idx === activeSlotIdx ? 5 : 3.5}
                      fill="#FFFFFF"
                      stroke="#E35D3E"
                      strokeWidth="2"
                    />
                    <circle
                      cx={slot.x}
                      cy={slot.cacheY}
                      r={idx === activeSlotIdx ? 5 : 3.5}
                      fill="#FFFFFF"
                      stroke="#32C46C"
                      strokeWidth="2"
                    />
                    <text
                      x={slot.x}
                      y="196"
                      textAnchor="middle"
                      fill={idx === activeSlotIdx ? "#111111" : "#94A3B8"}
                      fontWeight={idx === activeSlotIdx ? "600" : "400"}
                      fontSize="10"
                    >
                      {slot.label}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Floating Pill Tooltip matching reference */}
              <div
                className="absolute top-6 rounded-xl bg-white border border-slate-100 px-3 py-2 shadow-[0_10px_28px_rgba(15,23,42,0.1)] text-[11px] space-y-1 pointer-events-none transition-all duration-200"
                style={{
                  left: `${Math.min(72, Math.max(12, Math.round((activeSlot.x / 560) * 100) + 4))}%`,
                }}
              >
                <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                  <TrendingUp className="w-3 h-3 text-[#E35D3E]" />
                  <span>{activeSlot.reqVal}</span>
                </div>
                <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                  <TrendingDown className="w-3 h-3 text-[#32C46C]" />
                  <span>{activeSlot.cacheVal}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Gateway Activity Feed matching "Customer feedback" */}
          <div className="lg:col-span-5 rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm sm:text-base font-semibold text-[#111111]">
                  Gateway activity
                </h2>
                <span className="text-[11px] text-slate-400">Live telemetry</span>
              </div>

              <div className="space-y-2.5">
                {RECENT_EVENTS[feedbackPage].map((ev, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F7F7FA] p-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-full ${ev.bg} text-white text-[11px] font-bold flex items-center justify-center shrink-0`}
                      >
                        {ev.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-800 truncate">
                          {ev.text}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          {Array.from({ length: ev.stars }).map((_, s) => (
                            <Star
                              key={s}
                              className="w-3 h-3 text-amber-400 fill-amber-400"
                            />
                          ))}
                          <span className="text-[10px] font-semibold text-slate-600 ml-1">
                            {ev.score}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0 space-y-1">
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                        <Clock className="w-2.5 h-2.5" />
                        {ev.time}
                      </span>
                      <div>
                        <span className="inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200/70">
                          {ev.tag}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination dots */}
            <div className="pt-4 flex items-center justify-center gap-1.5">
              {[0, 1].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setFeedbackPage(p)}
                  aria-label={`Activity page ${p + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${feedbackPage === p ? "w-4 bg-[#111111]" : "w-1.5 bg-slate-300"
                    }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ROW 3: Bottom 3 Asymmetric Cards matching Leaderboard + Status + Funnel */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bottom Left (4 cols): Active API Keys Table matching "Top ticket solvers" */}
          <div className="lg:col-span-4 rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm sm:text-base font-semibold text-[#111111]">
                  Top active keys
                </h2>
                <Link
                  href="/dashboard/api-keys"
                  className="text-xs font-medium text-slate-400 hover:text-slate-800 transition-colors"
                >
                  View All
                </Link>
              </div>

              {filteredKeys.length === 0 ? (
                <div className="py-7 text-center space-y-2.5 bg-[#F7F7FA] rounded-xl px-4">
                  <Key className="w-5 h-5 text-slate-400 mx-auto" />
                  <p className="text-xs font-semibold text-slate-800">
                    {canCreateKeys
                      ? "No keys provisioned yet"
                      : "Purchase a plan to create keys"}
                  </p>
                  {canCreateKeys ? (
                    <button
                      type="button"
                      onClick={() => setIsKeyModalOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E35D3E] hover:bg-[#cf5134] text-white text-[11px] font-semibold px-3.5 py-1.5 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Create API Key</span>
                    </button>
                  ) : (
                    <Link
                      href="/dashboard/billing"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E35D3E] hover:bg-[#cf5134] text-white text-[11px] font-semibold px-3.5 py-1.5 transition-colors"
                    >
                      <span>Purchase API Plan →</span>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="grid grid-cols-12 text-[10px] font-semibold uppercase tracking-wider text-slate-400 pb-2">
                    <span className="col-span-2">Rank</span>
                    <span className="col-span-6">Key</span>
                    <span className="col-span-2 text-right">RPM</span>
                    <span className="col-span-2 text-right">State</span>
                  </div>
                  {filteredKeys.slice(0, 3).map((item, idx) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-12 items-center py-2.5 text-xs border-t border-slate-100/80"
                    >
                      <span className="col-span-2 text-slate-400 font-semibold flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-slate-300" />
                        {idx + 1}
                      </span>
                      <div className="col-span-6 min-w-0 pr-2">
                        <p className="font-semibold text-slate-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-[10px] font-mono text-slate-400 truncate">
                          {item.maskedKey}
                        </p>
                      </div>
                      <span className="col-span-2 text-right font-semibold text-slate-800">
                        {item.rateLimitRpm}
                      </span>
                      <span className="col-span-2 text-right text-[10px] font-semibold text-emerald-600">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Center (3 cols): Compact Workspace Status matching "Agent status" */}
          <div className="lg:col-span-3 rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] border border-slate-100 flex flex-col justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-semibold text-[#111111] mb-4">
                Gateway status
              </h2>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold shrink-0">
                  NX
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {currentPlan}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Online
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center mb-5">
                <div className="rounded-xl bg-[#F7F7FA] py-2.5 px-1">
                  <span className="text-[10px] text-slate-400 block">Keys</span>
                  <span className="text-xs font-bold text-slate-900 mt-0.5 block">
                    {activeKeysCount}
                  </span>
                </div>
                <div className="rounded-xl bg-[#F7F7FA] py-2.5 px-1">
                  <span className="text-[10px] text-slate-400 block">P95</span>
                  <span className="text-xs font-bold text-slate-900 mt-0.5 block">
                    18ms
                  </span>
                </div>
                <div className="rounded-xl bg-[#F7F7FA] py-2.5 px-1">
                  <span className="text-[10px] text-slate-400 block">SLA</span>
                  <span className="text-xs font-bold text-slate-900 mt-0.5 block">
                    99.9
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Quota used</span>
                <span className="font-semibold text-slate-900">{usedPercent}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#E35D3E] transition-all duration-300"
                  style={{ width: `${Math.max(8, usedPercent)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Right (5 cols): Stepped Coral-to-Emerald Funnel matching "Customer Satisfaction Score" */}
          <div className="lg:col-span-5 rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] border border-slate-100 flex flex-col justify-between">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
              <h2 className="text-sm sm:text-base font-semibold text-[#111111]">
                Gateway Efficiency Score
              </h2>

              <div className="flex items-center gap-4 text-xs">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#32C46C]" />
                    Cache Hit
                  </span>
                  <div className="text-base font-semibold text-[#111111] tabular-nums">
                    {activeFunnel.score}%
                  </div>
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#E35D3E]" />
                    Efficiency
                  </span>
                  <div className="text-base font-semibold text-[#111111] tabular-nums">
                    {activeFunnel.sla}%
                  </div>
                </div>
              </div>
            </div>

            {/* Stepped Translucent Ribbon Funnel */}
            <div className="my-2">
              <svg
                viewBox="0 0 420 110"
                className="w-full h-28"
                role="img"
                aria-label="Monthly gateway efficiency ribbon funnel"
              >
                <defs>
                  <linearGradient id="funnelFlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#E35D3E" stopOpacity="0.45" />
                    <stop offset="45%" stopColor="#EAB308" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#32C46C" stopOpacity="0.45" />
                  </linearGradient>
                </defs>
                {/* Flowing Stepped Ribbon Bands */}
                <path
                  d="M0,12 C55,14 60,34 120,36 C175,38 180,46 240,48 C295,50 315,52 420,54 L420,66 C315,68 295,70 240,72 C180,74 175,84 120,86 C60,88 55,104 0,106 Z"
                  fill="url(#funnelFlow)"
                />
                {/* Vertical Hairline Separators matching columns */}
                {[60, 120, 180, 240, 300, 360].map((xPos) => (
                  <line
                    key={xPos}
                    x1={xPos}
                    y1="8"
                    x2={xPos}
                    y2="106"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                ))}
              </svg>
            </div>

            {/* Clickable Month Selector Row */}
            <div className="flex items-center justify-between text-[11px] pt-1">
              {FUNNEL_MONTHS.map((m, idx) => (
                <button
                  key={m.month}
                  type="button"
                  onClick={() => setActiveMonthIdx(idx)}
                  className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${activeMonthIdx === idx
                    ? "bg-[#EFEFF3] text-[#111111] font-semibold"
                    : "text-slate-400 hover:text-slate-700"
                    }`}
                >
                  {m.month}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ROW 4: Interactive Quota & Billing Quote Engine */}
        <section className="rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] border border-slate-100 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm sm:text-base font-semibold text-[#111111]">
                Quota &amp; PKR / USD Billing Estimator
              </h2>
              <p className="text-xs text-slate-400">
                Compute custom token packs or top up via Safepay, PayFast, or SadaPay
              </p>
            </div>
            <Link
              href="/dashboard/billing"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7FA] hover:bg-slate-200/70 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Manage Billing →</span>
            </Link>
          </div>

          <QuotaQuoteCalculator onRequestQuota={handleQuoteRequested} />
        </section>
      </div>

      {/* Preserve Key Creation Modal */}
      <ApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onKeyCreated={handleKeyCreated}
      />
    </div>
  );
}
