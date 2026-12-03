"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "animejs";
import {
  Rocket,
  Building2,
  Briefcase,
  Bot,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/landing/page-hero";
import { SecurityComplianceSection } from "@/components/landing/security-compliance";

gsap.registerPlugin(ScrollTrigger);

const SOLUTIONS = [
  {
    id: "startups",
    label: "AI-Native Startups",
    icon: Rocket,
    headline: "Ship multi-model products in hours without billing surprises",
    description:
      "Switch dynamically between Gemini 3.8 Flash, Claude, and GPT-4o behind a single OpenAI-compatible key. Test models safely with hard monthly spending ceilings.",
    highlights: [
      "10M starter token allowance with instant PKR & USD checkout",
      "Single unified SDK interface for chat, embeddings, and video",
      "Semantic vector caching reduces burn during traffic spikes",
    ],
    badge: "Time-to-Market < 10 mins",
  },
  {
    id: "enterprise",
    label: "Regulated Enterprises",
    icon: Building2,
    headline: "Data sovereignty, Zero-Data Retention, and SOC2 governance",
    description:
      "Keep customer prompts strictly inside volatile edge RAM. Isolate workloads with tenant-scoped API keys, IP allowlists, and immutable audit ledgers.",
    highlights: [
      "Strict ZDR guarantees across Google Vertex & OpenAI interconnects",
      "99.99% SLA-backed multi-region Active/Active Anycast failover",
      "Consolidated SadaBiz / enterprise wire invoicing & RBAC controls",
    ],
    badge: "99.99% Enterprise SLA",
  },
  {
    id: "agencies",
    label: "Software Agencies",
    icon: Briefcase,
    headline: "Isolate client AI budgets and settle seamlessly in PKR or USD",
    description:
      "Provision dedicated scoped API keys per client project, enforce strict RPM/TPM rate ceilings, and track per-workspace token attribution from one console.",
    highlights: [
      "Separate project keys so one client never drains another's pool",
      "Native Safepay, PayFast, SadaPay, and Raast local bank settlement",
      "Real-time per-key latency and usage breakdown",
    ],
    badge: "Multi-Tenant Isolation",
  },
  {
    id: "agents",
    label: "Autonomous Agent Teams",
    icon: Bot,
    headline: "Resilient high-RPM concurrency for background workflows",
    description:
      "Agent loops issue bursts of parallel completion and reasoning calls. Nexora smooths upstream rate limits by failing over seamlessly across providers.",
    highlights: [
      "Automatic circuit-breaking when primary providers throttle RPM",
      "2,500+ to 10,000+ RPM burst capacity across edge PoPs",
      "Low-latency SSE streaming with automatic retry backoff",
    ],
    badge: "High-Concurrency Mesh",
  },
];

export default function SolutionsPage() {
  const [selectedId, setSelectedId] = useState("startups");
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".solution-reveal",
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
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

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !cardRef.current) return;

    const anim = animate(cardRef.current, {
      opacity: [0.45, 1],
      translateY: [10, 0],
      duration: 320,
      ease: "outCubic",
    });

    return () => {
      anim.revert();
    };
  }, [selectedId]);

  const current = SOLUTIONS.find((s) => s.id === selectedId) || SOLUTIONS[0];
  const ActiveIcon = current.icon;

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      <Navbar />

      <main className="flex-1">
        <PageHero
          badge="Solutions by Team"
          title="Tailored AI infrastructure for every engineering stage"
          subtitle="Whether launching an AI product in hours or governing multi-billion-token enterprise workloads with USD and PKR billing, Nexora adapts cleanly to your team."
          primaryCta={{ label: "Start building", href: "/signup" }}
          secondaryCta={{ label: "View pricing", href: "/pricing" }}
        />

        <section
          ref={sectionRef}
          className="py-24 bg-white border-b border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="solution-reveal text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
                Built around how your organization ships AI
              </h2>
              <p className="text-base text-slate-500 leading-relaxed">
                Select a deployment profile below to inspect recommended gateway controls and settlement workflows.
              </p>
            </div>

            <div className="solution-reveal flex flex-wrap items-center justify-center gap-2 mb-10">
              {SOLUTIONS.map((sol) => {
                const Icon = sol.icon;
                const isSelected = selectedId === sol.id;
                return (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => setSelectedId(sol.id)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      isSelected
                        ? "bg-slate-900 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{sol.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              ref={cardRef}
              className="solution-reveal rounded-3xl bg-[#FAFBFF] border border-slate-200/80 p-7 sm:p-12 shadow-[0_18px_50px_rgba(15,23,42,0.05)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-700">
                      <ActiveIcon className="w-3.5 h-3.5" />
                      {current.label}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                      <Sparkles className="w-3 h-3" />
                      {current.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-snug">
                    {current.headline}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {current.description}
                  </p>

                  <div className="pt-2">
                    <Link
                      href="/signup"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors"
                    >
                      <span>Deploy for {current.label}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/75 p-6 space-y-4">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Included Capabilities
                  </div>
                  <ul className="space-y-3.5">
                    {current.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SecurityComplianceSection />
      </main>

      <Footer />
    </div>
  );
}
