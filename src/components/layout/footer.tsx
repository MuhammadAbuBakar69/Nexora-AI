"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { NexoraBrandLogo } from "@/components/layout/nexora-logo";
import { SITE_TEXT } from "@/content/site-text";

export function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setIsSubscribed(true);
  };

  const columns = [
    {
      title: "Product",
      links: [
        { label: "Overview", href: "/" },
        { label: "Gateway Routing", href: "/platform" },
        { label: "Token Governance", href: "/dashboard/tokens" },
        { label: "AI Models Catalog", href: "/dashboard/models" },
        { label: "Pricing & Plans", href: "/pricing" },
      ],
    },
    {
      title: "Use Cases",
      links: [
        { label: "For Engineering Teams", href: "/solutions" },
        { label: "For AI Startups", href: "/solutions" },
        { label: "Multi-Tenant SaaS", href: "/platform" },
        { label: "PKR Billing (Safepay)", href: "/dashboard/billing" },
        { label: "Enterprise Controls", href: "/admin" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "API Reference", href: "/developers" },
        { label: "SDK Quickstarts", href: "/dashboard/docs" },
        { label: "Live Simulator", href: "/#sandbox" },
        { label: "Security & RLS", href: "/resources" },
        { label: "Documentation", href: "/dashboard/docs" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Customer Console", href: "/dashboard" },
        { label: "Sign In", href: "/login" },
        { label: "Create Workspace", href: "/signup" },
        { label: "System Status", href: "/resources" },
        { label: "Contact Enterprise", href: "mailto:enterprise@nexora.cloud" },
      ],
    },
  ];

  return (
    <footer className="w-full bg-white text-slate-900 border-t border-slate-200/80 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Top Row: Columns + Compact Dispatch Form */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 pb-12 border-b border-slate-200/80">
          <div className="col-span-2 md:col-span-4 space-y-4">
              <Link href="/" aria-label="Nexora AI Home" className="group inline-flex items-center">
                <NexoraBrandLogo size="md" />
              </Link>
              <p className="text-sm font-medium text-slate-600 max-w-xs leading-relaxed">
                {SITE_TEXT.footer.tagline}
              </p>
              <form onSubmit={handleSubscribe} className="max-w-xs">
                {isSubscribed ? (
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                    <Check className="w-3.5 h-3.5" />
                    <span>{SITE_TEXT.footer.subscribedMessage}</span>
                  </div>
                ) : (
                  <div className="flex items-center rounded-full border border-slate-200 bg-slate-50/70 p-1 focus-within:border-slate-400 transition-colors">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={SITE_TEXT.footer.emailPlaceholder}
                      required
                      className="w-full px-3 py-1 text-xs text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="w-7 h-7 rounded-full bg-[#111111] hover:bg-slate-800 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </form>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="col-span-1 md:col-span-2 space-y-3.5">
              <p className="text-sm font-bold tracking-[-0.01em] text-[#111111]">{col.title}</p>
              <ul className="space-y-2.5 text-[0.8125rem] font-medium text-slate-600">
                {col.links.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith("mailto:") ? (
                      <a
                        href={item.href}
                        className="hover:text-slate-900 transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="hover:text-slate-900 transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-900">Nexora AI</span>
            <span>© 2026 Nexora Technologies Inc. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/resources" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/resources" className="hover:text-slate-900 transition-colors">
              Terms of Service
            </Link>
            <Link href="/resources" className="hover:text-slate-900 transition-colors">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
