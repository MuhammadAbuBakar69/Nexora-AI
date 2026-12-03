"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger } from "animejs";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Coins,
  CreditCard,
  Key,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { SITE_TEXT } from "@/content/site-text";

/* ============================================================================
   1. SPLIT WORKSPACE SHOWCASE ("Your all-in-one AI gateway workspace")
   ============================================================================ */
export function WorkspaceSplitSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".split-showcase-card",
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-24 bg-white border-b border-slate-200/80 overflow-hidden"
    >
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight">
            {SITE_TEXT.workspaceSplit.headingLine1}
            <br />
            {SITE_TEXT.workspaceSplit.headingLine2}
          </h2>
          <p className="mt-3.5 text-base font-medium text-slate-600 leading-[1.65]">
            {SITE_TEXT.workspaceSplit.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Showcase Card */}
          <div className="split-showcase-card flex flex-col">
            <div className="relative rounded-3xl border border-slate-200/80 bg-[radial-gradient(circle_at_50%_40%,rgba(219,234,254,0.85),rgba(248,250,252,0.95)_75%)] p-6 sm:p-8 overflow-hidden min-h-[260px] flex flex-col justify-center gap-3">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-900">
                    Unified /api/v1/chat/completions
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">
                  Automatic routing across Gemini 3.8 Flash, GPT-4o, and Claude 3.5 Sonnet.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                    gemini-3.8-flash
                  </span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
                    gpt-4o
                  </span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    18ms P95
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 border border-slate-200/80 p-3.5 shadow-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                    <Key className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">SHA-256 Key Vault</p>
                    <p className="text-[11px] text-slate-500">nx_live_••••98b4 • 2,500 RPM</p>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
            </div>

            <div className="mt-5 px-1">
              <div className="flex items-center gap-2 mb-1.5">
                <Layers className="w-4 h-4 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900">
                  {SITE_TEXT.workspaceSplit.leftCard.title}
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {SITE_TEXT.workspaceSplit.leftCard.description}
              </p>
            </div>
          </div>

          {/* Right Showcase Card */}
          <div className="split-showcase-card flex flex-col">
            <div className="relative rounded-3xl border border-slate-200/80 bg-[radial-gradient(circle_at_50%_40%,rgba(219,234,254,0.85),rgba(248,250,252,0.95)_75%)] p-6 sm:p-8 overflow-hidden min-h-[260px] flex flex-col justify-center gap-3">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-900">
                    Commercial Quota &amp; Settlement
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#ECFEFF] text-[#0E7490] border border-[#A5F3FC]">
                    PKR / USD
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 my-2.5">
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                    <span className="text-[10px] text-slate-500 block">Monthly Quota</span>
                    <span className="text-sm font-bold text-slate-900">75,000,000</span>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                    <span className="text-[10px] text-slate-500 block">Growth Tier</span>
                    <span className="text-sm font-bold text-slate-900">₨69,720 PKR</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Safepay • PayFast • SadaPay / Raast</span>
                  <span className="text-emerald-600 font-semibold">Webhook Verified</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 border border-slate-200/80 p-3.5 shadow-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Zero-Overdraft Guardrail</p>
                    <p className="text-[11px] text-slate-500">HTTP 429 protection at 100% cap</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  RLS Enforced
                </span>
              </div>
            </div>

            <div className="mt-5 px-1">
              <div className="flex items-center gap-2 mb-1.5">
                <CreditCard className="w-4 h-4 text-[#02AAB0]" />
                <h3 className="text-base font-bold text-slate-900">
                  {SITE_TEXT.workspaceSplit.rightCard.title}
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {SITE_TEXT.workspaceSplit.rightCard.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   2. TABBED WORKFLOW SECTION ("Manage AI traffic faster with your team")
   ============================================================================ */
export function TabbedWorkflowSection() {
  const [activeTab, setActiveTab] = useState<"routing" | "quotas" | "security">("routing");
  const listRef = useRef<HTMLDivElement>(null);

  const tabData = {
    routing: {
      heading: SITE_TEXT.tabbedWorkflow.tabs.routing.heading,
      description: SITE_TEXT.tabbedWorkflow.tabs.routing.description,
      events: [
        { title: "Gemini 3.8 Flash connected", meta: "2ms ago • US-WEST-01 • 200 OK", tag: "18ms", tone: "bg-sky-100 text-sky-700" },
        { title: "OpenAI GPT-4o stream verified", meta: "6s ago • EU-CENTRAL • 2,140 tok", tag: "26ms", tone: "bg-emerald-100 text-emerald-700" },
        { title: "Anthropic fallback policy active", meta: "14s ago • Zero packet loss", tag: "READY", tone: "bg-slate-100 text-slate-700" },
      ],
    },
    quotas: {
      heading: SITE_TEXT.tabbedWorkflow.tabs.quotas.heading,
      description: SITE_TEXT.tabbedWorkflow.tabs.quotas.description,
      events: [
        { title: "Growth Tier 75M quota allocated", meta: "Org: Acme AI Labs • Active", tag: "75M", tone: "bg-emerald-100 text-emerald-700" },
        { title: "Safepay checkout settled", meta: "₨69,720 PKR • Webhook verified", tag: "PAID", tone: "bg-sky-100 text-sky-700" },
        { title: "80% soft threshold alert armed", meta: "Zero-overdraft guardrail enabled", tag: "ACTIVE", tone: "bg-amber-100 text-amber-700" },
      ],
    },
    security: {
      heading: SITE_TEXT.tabbedWorkflow.tabs.security.heading,
      description: SITE_TEXT.tabbedWorkflow.tabs.security.description,
      events: [
        { title: "Key nx_live_98b4... hashed & stored", meta: "Created by admin • SHA-256", tag: "HASHED", tone: "bg-sky-100 text-sky-700" },
        { title: "Admin role verified via user_roles", meta: "Server-side getUser() enforced", tag: "STRICT", tone: "bg-emerald-100 text-emerald-700" },
        { title: "Audit trail logged for key creation", meta: "Immutable append-only ledger", tag: "LOGGED", tone: "bg-slate-100 text-slate-700" },
      ],
    },
  }[activeTab];

  // Anime.js stagger whenever user switches tabs
  useEffect(() => {
    if (!listRef.current || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = listRef.current.querySelectorAll(".workflow-anime-item");
    if (!items.length) return;

    const anim = animate(items, {
      translateX: [16, 0],
      opacity: [0, 1],
      delay: stagger(75),
      duration: 460,
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [activeTab]);

  return (
      <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight">
              {SITE_TEXT.tabbedWorkflow.headingLine1}
              <br />
              {SITE_TEXT.tabbedWorkflow.headingLine2}
            </h2>
            <p className="mt-3.5 text-base font-medium text-slate-600 leading-[1.65]">
              {SITE_TEXT.tabbedWorkflow.subtitle}
            </p>

            {/* Pill Tabs */}
            <div className="mt-7 inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 p-1 shadow-2xs">
              {(
                [
                  { id: "routing", label: SITE_TEXT.tabbedWorkflow.tabs.routing.label, icon: Zap },
                  { id: "quotas", label: SITE_TEXT.tabbedWorkflow.tabs.quotas.label, icon: Coins },
                  { id: "security", label: SITE_TEXT.tabbedWorkflow.tabs.security.label, icon: ShieldCheck },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${active
                      ? "bg-[#111111] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Split Content Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-10 shadow-sm">
            <div className="lg:col-span-5 space-y-5">
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-snug">
                {tabData.heading}
              </h3>
              <p className="text-sm sm:text-[0.9375rem] text-slate-600 leading-relaxed">
                {tabData.description}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 transition-colors"
                >
                  <span>Get started free</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/dashboard/docs"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold px-5 py-2.5 transition-colors"
                >
                  <span>View API docs</span>
                </Link>
              </div>
            </div>

            <div
              ref={listRef}
              className="lg:col-span-7 rounded-2xl bg-[radial-gradient(circle_at_60%_30%,rgba(219,234,254,0.65),rgba(248,250,252,0.95)_80%)] border border-slate-200/70 p-5 space-y-3"
            >
              {tabData.events.map((ev, i) => (
                <div
                  key={`${activeTab}-${i}`}
                  className="workflow-anime-item rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 shadow-xs flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                      {ev.title}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{ev.meta}</p>
                  </div>
                  <span
                    className={`shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-full ${ev.tone}`}
                  >
                    {ev.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      );
}

      /* ============================================================================
         3. 3-CARD FEATURE ROW ("Plan workloads and scale models effortlessly")
         ============================================================================ */
      export function ThreeCardFeatureGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current || typeof window === "undefined") return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
          gsap.fromTo(
            ".three-feature-card",
            { opacity: 0.92, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "all",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top 92%",
                once: true,
              },
            }
          );
    }, gridRef);

    return () => ctx.revert();
  }, []);

        return (
        <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200/80 overflow-hidden">
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight">
                {SITE_TEXT.threeCardGrid.headingLine1}
                <br />
                {SITE_TEXT.threeCardGrid.headingLine2}
              </h2>
              <p className="mt-3.5 text-base font-medium text-slate-600 leading-[1.65]">
                {SITE_TEXT.threeCardGrid.subtitle}
              </p>
            </div>

            <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="three-feature-card rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow">
                <div className="h-44 bg-[radial-gradient(circle_at_50%_35%,rgba(219,234,254,0.9),rgba(248,250,252,0.95))] p-5 flex flex-col justify-center gap-2 border-b border-slate-100">
                  <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs flex items-center justify-between">
                    <span>Google Gemini 3.8 Flash</span>
                    <span className="text-[10px] text-emerald-600 font-bold">ONLINE</span>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs flex items-center justify-between translate-x-2">
                    <span>OpenAI GPT-4o</span>
                    <span className="text-[10px] text-emerald-600 font-bold">ONLINE</span>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs flex items-center justify-between">
                    <span>Claude 3.5 Sonnet</span>
                    <span className="text-[10px] text-emerald-600 font-bold">ONLINE</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-[0.9375rem] font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-sky-600" />
                    <span>{SITE_TEXT.threeCardGrid.cards[0].title}</span>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {SITE_TEXT.threeCardGrid.cards[0].desc}
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="three-feature-card rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow">
                <div className="h-44 bg-[radial-gradient(circle_at_50%_35%,rgba(219,234,254,0.9),rgba(248,250,252,0.95))] p-5 flex items-center justify-center border-b border-slate-100">
                  <div className="w-full rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-sm space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-900">Production Key</span>
                      <span className="text-[10px] bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded-full font-semibold">
                        1,000 RPM
                      </span>
                    </div>
                    <div className="text-[11px] font-mono bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-1.5 text-slate-600 truncate">
                      nx_live_••••••fae01
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-semibold">
                      <Lock className="w-3 h-3" />
                      <span>SHA-256 Salted Storage</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-[0.9375rem] font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                    <Key className="w-4 h-4 text-sky-600" />
                    <span>{SITE_TEXT.threeCardGrid.cards[1].title}</span>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {SITE_TEXT.threeCardGrid.cards[1].desc}
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="three-feature-card rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow">
                <div className="h-44 bg-[radial-gradient(circle_at_50%_35%,rgba(209,250,229,0.75),rgba(248,250,252,0.95))] p-5 flex items-center justify-center border-b border-slate-100">
                  <div className="w-full rounded-2xl bg-white border border-slate-200/80 p-3.5 shadow-sm space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">Token Metering</span>
                      <span className="text-emerald-600 font-bold">Live</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-sky-500 to-[#02AAB0]" />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>14.2M used</span>
                      <span>75.0M limit</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-[0.9375rem] font-bold text-slate-900 mb-1.5 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-600" />
                    <span>{SITE_TEXT.threeCardGrid.cards[2].title}</span>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {SITE_TEXT.threeCardGrid.cards[2].desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        );
}

        /* ============================================================================
           4. SPLIT INTEGRATIONS ("Organize AI traffic and boost team velocity")
           ============================================================================ */
        export function IntegrationsSplitSection() {
  const rowsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rowsRef.current || typeof window === "undefined") return;
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

          gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
            gsap.fromTo(
              ".integration-row-item",
              { opacity: 0.92, x: 14 },
              {
                opacity: 1,
                x: 0,
                duration: 0.55,
                stagger: 0.09,
                ease: "power3.out",
                clearProps: "all",
                scrollTrigger: {
                  trigger: rowsRef.current,
                  start: "top 92%",
                  once: true,
                },
              }
            );
    }, rowsRef);

    return () => ctx.revert();
  }, []);

          const rowIcons = [
          {icon: Sparkles, iconBg: "bg-sky-50 text-sky-600 border-sky-200" },
          {icon: Server, iconBg: "bg-slate-100 text-slate-900 border-slate-200" },
          {icon: CreditCard, iconBg: "bg-emerald-50 text-[#02AAB0] border-emerald-200" },
          ];

  const rows = SITE_TEXT.integrationsSplit.rows.map((r, idx) => ({
            ...r,
    ...rowIcons[idx % rowIcons.length],
  }));

          return (
            <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200/80 overflow-hidden">
              <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight">
                    {SITE_TEXT.integrationsSplit.heading}
                  </h2>
                  <p className="text-base font-medium text-slate-600 leading-[1.65]">
                    {SITE_TEXT.integrationsSplit.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href="/signup"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 transition-colors"
                    >
                      <span>{SITE_TEXT.integrationsSplit.primaryCta}</span>
                    </Link>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold px-5 py-2.5 transition-colors"
                    >
                      <span>{SITE_TEXT.integrationsSplit.secondaryCta}</span>
                    </Link>
                  </div>
                </div>

                <div ref={rowsRef} className="lg:col-span-7 divide-y divide-slate-200/80 bg-white rounded-3xl border border-slate-200/80 px-6 shadow-xs">
                  {rows.map((row, idx) => {
                    const Icon = row.icon;
                    return (
                      <div key={idx} className="integration-row-item py-6 flex items-start gap-4">
                        <div
                          className={`w-10 h-10 rounded-xl border ${row.iconBg} flex items-center justify-center shrink-0`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-slate-900">
                            {row.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                            {row.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
            );
}

            /* ============================================================================
               5. FULL CONSOLE PREVIEW ("Smart AI gateway for growing teams")
               ============================================================================ */
            export function ConsoleShowcaseSection() {
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!previewRef.current || typeof window === "undefined") return;
              if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

              gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
                gsap.fromTo(
                  previewRef.current,
                  { opacity: 0.92, y: 20, scale: 0.985 },
                  {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.7,
                    ease: "power3.out",
                    clearProps: "all",
                    scrollTrigger: {
                      trigger: previewRef.current,
                      start: "top 92%",
                      once: true,
                    },
                  }
                );
    }, previewRef);

    return () => ctx.revert();
  }, []);

              return (
                <section className="relative py-20 sm:py-24 bg-white border-b border-slate-200/80 overflow-hidden">
                  <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight">
                          {SITE_TEXT.consoleShowcase.headingLine1}
                          <br />
                          {SITE_TEXT.consoleShowcase.headingLine2}
                        </h2>
                          <p className="mt-3.5 text-base font-medium text-slate-600 leading-[1.65]">
                            {SITE_TEXT.consoleShowcase.subtitle}
                          </p>
                          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <Link
                              href="/signup"
                              className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-slate-800 text-white text-xs font-bold px-6 py-2.5 transition-colors shadow-sm"
                            >
                              <span>{SITE_TEXT.consoleShowcase.primaryCta}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            <Link
                              href="/dashboard"
                              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold px-6 py-2.5 transition-colors"
                            >
                              <span>{SITE_TEXT.consoleShowcase.secondaryCta}</span>
                            </Link>
                          </div>
                        </div>

                        {/* Clean Light Dashboard Mockup Window */}
                        <div
                          ref={previewRef}
                          className="relative rounded-3xl border border-slate-200/90 bg-white shadow-[0_28px_70px_-20px_rgba(15,23,42,0.18)] overflow-hidden"
                        >
                          {/* Window Chrome */}
                          <div className="px-5 py-3.5 border-b border-slate-200/80 bg-slate-50/70 flex items-center justify-between text-xs text-slate-500">
                            <div className="flex items-center gap-2 font-semibold text-slate-900">
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                              <span>Nexora AI Console</span>
                            </div>
                            <div className="hidden sm:flex items-center gap-3 text-[11px]">
                              <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700">
                                Production Workspace
                              </span>
                              <span className="text-emerald-600 font-semibold">99.99% SLA</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-12">
                            {/* Mock Sidebar */}
                            <div className="hidden md:block md:col-span-3 border-r border-slate-100 p-4 space-y-1.5 bg-slate-50/40 text-xs">
                              {[
                                { label: "Dashboard", active: true },
                                { label: "API Keys", active: false },
                                { label: "AI Models", active: false },
                                { label: "Token Usage", active: false },
                                { label: "Billing & Safepay", active: false },
                                { label: "Settings", active: false },
                              ].map((item) => (
                                <div
                                  key={item.label}
                                  className={`px-3 py-2 rounded-xl font-medium ${item.active
                                    ? "bg-white text-slate-900 border border-slate-200/80 shadow-2xs font-semibold"
                                    : "text-slate-500"
                                    }`}
                                >
                                  {item.label}
                                </div>
                              ))}
                            </div>

                            {/* Mock Kanban / Gateway Columns */}
                            <div className="md:col-span-9 p-5 sm:p-6">
                              <div className="flex items-center justify-between mb-5">
                                <div>
                                  <h3 className="text-sm font-bold text-slate-900">Gateway Overview</h3>
                                  <p className="text-[11px] text-slate-500">
                                    Active endpoints, token pools, and settlement pipelines
                                  </p>
                                </div>
                                <Link
                                  href="/dashboard/api-keys"
                                  className="rounded-full bg-[#111111] text-white text-[11px] font-semibold px-3.5 py-1.5"
                                >
                                  + Create API Key
                                </Link>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {[
                                  {
                                    col: "Active Models",
                                    items: [
                                      { title: "Gemini 3.8 Flash", sub: "18ms P95 • Active", badge: "GOOGLE" },
                                      { title: "OpenAI GPT-4o", sub: "26ms P95 • Active", badge: "OPENAI" },
                                    ],
                                  },
                                  {
                                    col: "Token Governance",
                                    items: [
                                      { title: "Growth Tier Pool", sub: "75,000,000 tokens", badge: "QUOTA" },
                                      { title: "Zero-Overdraft", sub: "Hard cap enforced", badge: "GUARD" },
                                    ],
                                  },
                                  {
                                    col: "Payment Rails",
                                    items: [
                                      { title: "Safepay 3DS", sub: "Cards & Raast ready", badge: "LIVE" },
                                      { title: "SadaPay / PayFast", sub: "PKR commercial billing", badge: "PKR" },
                                    ],
                                  },
                                ].map((group) => (
                                  <div
                                    key={group.col}
                                    className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-3 space-y-2.5"
                                  >
                                    <p className="text-[11px] font-bold text-slate-600 px-1">{group.col}</p>
                                    {group.items.map((card) => (
                                      <div
                                        key={card.title}
                                        className="rounded-xl bg-white border border-slate-200/80 p-3 shadow-2xs"
                                      >
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                          <span className="text-xs font-semibold text-slate-900 truncate">
                                            {card.title}
                                          </span>
                                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                                            {card.badge}
                                          </span>
                                        </div>
                                        <p className="text-[11px] text-slate-500">{card.sub}</p>
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                    </div>
                </section>
                );
}
