"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, Lock, Key, Server, EyeOff, FileText, Check } from "lucide-react";
import { SITE_TEXT } from "@/content/site-text";

gsap.registerPlugin(ScrollTrigger);

const SECURITY_PILLARS = [
  {
    code: "SEC-01",
    title: "Zero-Data Retention Architecture",
    description:
      "Prompts and completions stream strictly through volatile edge memory. Nexora never logs payload content, never stores customer outputs, and never uses your traffic for model training.",
    icon: EyeOff,
    badge: "ZDR Enforced",
  },
  {
    code: "SEC-02",
    title: "Hardware KMS & In-Transit Encryption",
    description:
      "Every request is encrypted using TLS 1.3 with Perfect Forward Secrecy in transit, and AES-256-GCM for encrypted vector storage. Customer-managed keys (CMEK) supported.",
    icon: Lock,
    badge: "AES-256-GCM",
  },
  {
    code: "SEC-03",
    title: "SOC2 Type II & HIPAA Compliance",
    description:
      "Independently verified security controls, continuous automated penetration testing, and formal Business Associate Agreements (BAAs) available for enterprise workloads.",
    icon: ShieldCheck,
    badge: "Audited",
  },
  {
    code: "SEC-04",
    title: "Dedicated Tenant VPC Peering",
    description:
      "Isolate your AI API gateway inside private virtual networks with static IP egress, AWS PrivateLink, and GCP VPC Service Controls to eliminate public internet exposure.",
    icon: Server,
    badge: "VPC Peering",
  },
  {
    code: "SEC-05",
    title: "Cryptographic Key Scoping & RBAC",
    description:
      "Issue credentials locked to specific models, maximum rate ceilings (RPM), and IP allowlists. Rotate or revoke keys instantly via UI or REST API with zero downtime.",
    icon: Key,
    badge: "Scoped Access",
  },
  {
    code: "SEC-06",
    title: "Immutable Event Audit Ledger",
    description:
      "Every administrative operation—key generation, quota grants, access requests, or revocations—is cryptographically hashed into an append-only compliance audit trail.",
    icon: FileText,
    badge: "Audit Ledger",
  },
];

export function SecurityComplianceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".security-pillar-card",
        { opacity: 0.92, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.07,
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
      className="py-24 bg-[#F3F8F6] border-b border-emerald-200/60 select-none relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(16,185,129,0.12),transparent_70%)]"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700 mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{SITE_TEXT.securityCompliance.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-slate-900 leading-[1.12] mb-4">
            {SITE_TEXT.securityCompliance.heading}
          </h2>
          <p className="text-base font-medium text-slate-600 leading-[1.65]">
            {SITE_TEXT.securityCompliance.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECURITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.code}
                className="security-pillar-card bg-white rounded-3xl border border-slate-200/80 p-7 flex flex-col justify-between shadow-[0_10px_35px_rgba(15,23,42,0.03)] hover:shadow-[0_18px_45px_rgba(15,23,42,0.07)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                    <span className="text-xs font-mono font-semibold text-sky-700">
                      {pillar.code}
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                      {pillar.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight leading-snug">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Enforced across all gateway endpoints</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
