"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { NexoraBrandLogo } from "@/components/layout/nexora-logo";
import { FooterWordmark } from "@/components/layout/footer-wordmark";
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
              <footer className="w-full bg-white text-[#0F172A] border-t border-slate-200/80 font-sans">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
                  {/* Top Row: Unified Brand + Minimal Inbox Input (Left) & 4 Link Columns (Right) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
                    <div className="lg:col-span-4 space-y-6">
                      <Link
                        href="/"
                        aria-label="Nexora AI Home"
                        className="group inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-xl p-0.5 -ml-0.5"
                      >
                        <NexoraBrandLogo size="md" />
                      </Link>

                      <div className="max-w-xs space-y-2.5">
                        <p className="text-sm font-bold tracking-[-0.01em] text-[#0F172A]">
                          Nexora in your inbox
                        </p>

                          <form onSubmit={handleSubscribe}>
                            {isSubscribed ? (
                                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                                  <Check className="w-3.5 h-3.5" />
                                  <span>{SITE_TEXT.footer.subscribedMessage}</span>
                                </div>
                                ) : (
                                  <div className="group flex items-center justify-between gap-2 border-b border-slate-900/80 focus-within:border-[#2557F5] pb-2 transition-colors">
                                    <label htmlFor="footer-email" className="sr-only">
                                      {SITE_TEXT.footer.emailPlaceholder}
                                    </label>
                                    <input
                                      id="footer-email"
                                      type="email"
                                      value={email}
                                      onChange={(e) => setEmail(e.target.value)}
                                      placeholder="Enter your email"
                                      required
                                      className="w-full text-sm font-medium text-[#0F172A] placeholder:text-slate-400 bg-transparent focus:outline-none"
                                    />
                                    <button
                                      type="submit"
                                      aria-label="Subscribe"
                                      className="p-1 text-[#0F172A] hover:text-[#2557F5] transition-transform duration-200 hover:translate-x-0.5 cursor-pointer shrink-0"
                                    >
                                      <ArrowRight className="w-4 h-4" />
                                    </button>
                                  </div>
                )}
                                </form>
                              </div>
          </div>

                          {/* 4 Structured Uppercase Navigation Columns */}
                          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
                            {columns.map((col) => (
                              <div key={col.title} className="space-y-3.5">
                                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0F172A]">
                                  {col.title}
                                </p>
                                <ul className="space-y-2.5 text-[13px] font-medium text-slate-600">
                                  {col.links.map((item) => (
                                    <li key={item.label}>
                                      {item.href.startsWith("mailto:") ? (
                                        <a
                                          href={item.href}
                                          className="hover:text-[#0F172A] transition-colors"
                                        >
                                          {item.label}
                                        </a>
                                      ) : (
                                        <Link
                                          href={item.href}
                                          className="hover:text-[#0F172A] transition-colors"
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
                      </div>
                    </div>

                      {/* Oversized Edge-to-Edge Geometric "nexora" Wireframe Wordmark */}
                      <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-6">
                        <FooterWordmark />
                      </div>

                      {/* Slim Bottom Legal & Copyright Strip */}
                      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-slate-400">
                        <span>© 2026 Nexora AI Technologies. All rights reserved.</span>
                        <div className="flex items-center gap-5">
                          <Link href="/resources" className="hover:text-[#0F172A] transition-colors">
                            Privacy Policy
                          </Link>
                          <Link href="/resources" className="hover:text-[#0F172A] transition-colors">
                            Terms of Service
                          </Link>
                          <Link href="/resources" className="hover:text-[#0F172A] transition-colors">
                            Security
                          </Link>
                        </div>
                      </div>
                    </footer>
                    );
}
