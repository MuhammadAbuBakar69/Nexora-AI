"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageHero } from "@/components/landing/page-hero";
import { PricingPreview } from "@/components/landing/pricing-preview";
import { FaqSection } from "@/components/landing/faq";

gsap.registerPlugin(ScrollTrigger);

const COMPARISON_ROWS = [
  {
    name: "Monthly Token Allowance",
    starter: "10,000,000",
    growth: "75,000,000",
    enterprise: "Custom / Multi-Billion",
  },
  {
    name: "Google Veo Video 2.0 (per second)",
    starter: "Available on demand",
    growth: "$0.150 / active sec",
    enterprise: "Dedicated Queue",
  },
  {
    name: "Active Scoped API Keys",
    starter: "Up to 3 keys",
    growth: "Up to 25 keys",
    enterprise: "Unlimited",
  },
  {
    name: "Anycast Edge PoPs",
    starter: "All 32 PoPs",
    growth: "All 32 PoPs",
    enterprise: "Dedicated Edge IP",
  },
  {
    name: "Semantic Vector Cache",
    starter: "25 GB Vault",
    growth: "150 GB Vault",
    enterprise: "Multi-TB Vault",
  },
  {
    name: "Rate Limit Ceilings",
    starter: "600 RPM",
    growth: "2,500 RPM",
    enterprise: "Custom (10k+ RPM)",
  },
  {
    name: "Zero-Data Retention (ZDR)",
    starter: "Enforced",
    growth: "Enforced",
    enterprise: "Enforced + Audit Proofs",
  },
  {
    name: "SLA Availability",
    starter: "99.9%",
    growth: "99.98%",
    enterprise: "99.99% Financial Backing",
  },
  {
    name: "Currency Support",
    starter: "USD & PKR",
    growth: "USD & PKR",
    enterprise: "Multi-Currency Wire / Invoicing",
  },
  {
    name: "Payment Gateways",
    starter: "Safepay / PayFast / SadaPay / Raast",
    growth: "Safepay / PayFast / SadaPay / Raast",
    enterprise: "Safepay / Multi-Currency Invoicing",
  },
];

export default function PricingPage() {
  const tableRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !tableRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".comparison-table-card",
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: tableRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, tableRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-900">
      <Navbar />

      <main className="flex-1">
        <PageHero
          badge="Transparent Quota Pricing"
          title="Predictable token packs in USD and PKR"
          subtitle="Start free, scale into high-volume token bundles, and settle seamlessly via Safepay, PayFast, SadaPay, Raast, or global Mastercard."
          primaryCta={{ label: "Estimate custom pack", href: "/#quota-calculator" }}
          secondaryCta={{ label: "Explore enterprise SLA", href: "/solutions" }}
        />

        <PricingPreview />

        {/* Feature Comparison Matrix */}
        <section ref={tableRef} className="py-24 bg-white border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
                Compare capabilities side by side
              </h2>
              <p className="text-base text-slate-500">
                Every tier enforces Zero-Data Retention and includes Anycast routing across all 32 edge regions.
              </p>
            </div>

            <div className="comparison-table-card bg-[#FAFBFF] rounded-3xl border border-slate-200/80 overflow-x-auto shadow-[0_16px_50px_rgba(15,23,42,0.04)]">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-white">
                    <th className="py-5 px-6 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Capability
                    </th>
                    <th className="py-5 px-6 text-sm font-bold text-slate-900">
                      Starter Quota
                    </th>
                    <th className="py-5 px-6 text-sm font-bold text-sky-700">
                      Growth Pool
                    </th>
                    <th className="py-5 px-6 text-sm font-bold text-slate-900">
                      Enterprise Scale
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.name}
                      className="hover:bg-white/70 transition-colors"
                    >
                      <td className="py-4 px-6 font-medium text-slate-800">
                        {row.name}
                      </td>
                      <td className="py-4 px-6 text-slate-600">{row.starter}</td>
                      <td className="py-4 px-6 font-medium text-slate-900">
                        {row.growth}
                      </td>
                      <td className="py-4 px-6 text-slate-700">
                        {row.enterprise}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
