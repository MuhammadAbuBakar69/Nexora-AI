"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, CreditCard } from "lucide-react";
import { QuotaQuoteCalculator } from "@/components/dashboard/quota-quote-calculator";
import { SadaPayCheckoutModal } from "@/components/dashboard/sadapay-checkout-modal";
import { SITE_TEXT } from "@/content/site-text";
import { GsapSplitText } from "@/components/animations/gsap-split-text";

export function PricingPreview() {
  const [activeTab, setActiveTab] = useState<"tiers" | "calculator">("calculator");
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<{
    name: string;
    amountPkr: number;
    amountUsd: number;
    tokensAllocated: number;
  } | null>(null);

  const plans = SITE_TEXT.pricing.plans;

  return (
    <section
      id="pricing"
      className="py-20 sm:py-24 bg-transparent border-b border-slate-200/80 font-sans relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md border border-emerald-200 px-3.5 py-1 text-xs font-semibold text-emerald-700 shadow-2xs mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{SITE_TEXT.pricing.badge}</span>
          </div>

          <GsapSplitText
            text={SITE_TEXT.pricing.heading}
            className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight"
          />
          <p className="mt-3.5 text-base font-medium text-slate-700 leading-[1.65]">
            {SITE_TEXT.pricing.subtitle}
          </p>

          <div className="inline-flex items-center p-1 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xs mt-7 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab("calculator")}
              className={`px-4 py-1.5 rounded-full font-semibold transition-all cursor-pointer ${activeTab === "calculator"
                  ? "bg-[#111111] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Interactive Quota Calculator
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("tiers")}
              className={`px-4 py-1.5 rounded-full font-semibold transition-all cursor-pointer ${activeTab === "tiers"
                  ? "bg-[#111111] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Standard Tier Matrix
            </button>
          </div>
        </div>

        {activeTab === "calculator" ? (
          <QuotaQuoteCalculator />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-7 flex flex-col justify-between transition-all ${plan.isPopular
                    ? "bg-[radial-gradient(circle_at_50%_0%,rgba(219,234,254,0.7),#ffffff_55%)] border-2 border-slate-900 shadow-[0_24px_60px_rgba(37,87,245,0.12)]"
                    : "bg-white/95 backdrop-blur-md border border-slate-200/95 shadow-[0_16px_42px_rgba(15,23,42,0.05)] hover:shadow-[0_22px_50px_rgba(15,23,42,0.08)]"
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                    <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${plan.isPopular
                          ? "bg-[#111111] text-white"
                          : "bg-slate-100 text-slate-600"
                        }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <div className="mb-6 pb-6 border-b border-slate-100">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-bold text-slate-900">
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-xs text-slate-500">{plan.period}</span>
                      )}
                    </div>
                    {plan.pkrPrice !== "Custom" && (
                      <span className="text-xs text-slate-500 block mt-1">
                        ≈ {plan.pkrPrice} PKR / month
                      </span>
                    )}
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-600">
                    {plan.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 space-y-2">
                  {plan.numericPkr > 0 ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedPlanForCheckout({
                            name: `${plan.name} Tier Allocation`,
                            amountPkr: plan.numericPkr,
                            amountUsd: plan.numericUsd,
                            tokensAllocated: plan.tokens,
                          })
                        }
                        className="w-full flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold bg-[#02AAB0] hover:bg-[#008f94] text-white transition-colors cursor-pointer"
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>Checkout ({plan.pkrPrice} PKR)</span>
                      </button>

                      <Link
                        href="/signup"
                        className="w-full flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <span>Start Free Account</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </>
                  ) : (
                    <Link
                      href="/signup"
                      className="w-full flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold bg-[#111111] hover:bg-slate-800 text-white transition-colors"
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedPlanForCheckout && (
          <SadaPayCheckoutModal
            isOpen={!!selectedPlanForCheckout}
            onClose={() => setSelectedPlanForCheckout(null)}
            planName={selectedPlanForCheckout.name}
            amountPkr={selectedPlanForCheckout.amountPkr}
            amountUsd={selectedPlanForCheckout.amountUsd}
            tokensAllocated={selectedPlanForCheckout.tokensAllocated}
          />
        )}
      </div>
    </section>
  );
}
