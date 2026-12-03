"use client";

import React, { useState } from "react";
import {
  Calculator,
  Sparkles,
  Video,
  Coins,
  Check,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { SadaPayCheckoutModal } from "@/components/dashboard/sadapay-checkout-modal";

interface QuotaQuoteCalculatorProps {
  onQuoteGenerated?: (quote: CustomerQuote) => void;
  onRequestQuota?: (quote: CustomerQuote) => void;
}

export interface CustomerQuote {
  monthlyTokens: number;
  monthlyVideoSeconds: number;
  monthlyImages: number;
  estimatedCostUsd: number;
  estimatedCostPkr: number;
  recommendedPlan: "starter" | "growth" | "enterprise";
  selectedModels: string[];
}

const USD_TO_PKR_RATE = 280;

export function QuotaQuoteCalculator({ onRequestQuota }: QuotaQuoteCalculatorProps) {
  const [tokenMillions, setTokenMillions] = useState<number>(10);
  const [videoSeconds, setVideoSeconds] = useState<number>(60);
  const [imageUnits, setImageUnits] = useState<number>(250);
  const [currency, setCurrency] = useState<"PKR" | "USD">("PKR");
  const [selectedTier] = useState<"standard" | "priority">("priority");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSadaPayOpen, setIsSadaPayOpen] = useState(false);

  const tokenCostUsd = tokenMillions * 2.5;
  const videoCostUsd = videoSeconds * 0.15;
  const imageCostUsd = imageUnits * 0.04;

  const subtotalUsd = tokenCostUsd + videoCostUsd + imageCostUsd;
  const platformFeeUsd = selectedTier === "priority" ? 25 : 10;
  const totalUsd = Math.round((subtotalUsd + platformFeeUsd) * 100) / 100;
  const totalPkr = Math.round(totalUsd * USD_TO_PKR_RATE);

  const recommendedPlan: "starter" | "growth" | "enterprise" =
    tokenMillions >= 50 || videoSeconds >= 300
      ? "enterprise"
      : tokenMillions >= 10 || videoSeconds >= 60
        ? "growth"
        : "starter";

  const handleRequestAllocation = () => {
    const quote: CustomerQuote = {
      monthlyTokens: tokenMillions * 1_000_000,
      monthlyVideoSeconds: videoSeconds,
      monthlyImages: imageUnits,
      estimatedCostUsd: totalUsd,
      estimatedCostPkr: totalPkr,
      recommendedPlan,
      selectedModels: ["gemini-3.8-flash", "google-veo", "text-embedding-004"],
    };

    if (onRequestQuota) {
      onRequestQuota(quote);
    }
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <div className="relative w-full rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_55px_-20px_rgba(15,23,42,0.12)] font-sans overflow-hidden">
      {/* Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between px-6 py-3.5 border-b border-slate-100 bg-slate-50/70 text-xs text-slate-500">
        <div className="flex items-center gap-2 font-medium text-slate-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Real-Time Quota &amp; Commercial Estimator</span>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="hidden sm:inline">$1.00 = PKR 280.00</span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
            Safepay &amp; Raast Ready
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Controls */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Calculator className="w-4 h-4 text-sky-600" />
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                Configure Monthly Workload
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Estimate monthly capacity across text LLMs, Google Veo video generation, and image models.
            </p>
          </div>

          {/* Slider 1 */}
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/70">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-sky-600" />
                <span className="text-xs font-bold text-slate-900">LLM Text Tokens</span>
              </div>
              <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
                {tokenMillions}M Tokens / mo
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mb-3">
              Covers Gemini 3.8 Flash, Claude 3.5 Sonnet, and GPT-4o input/output tokens.
            </p>
            <input
              type="range"
              min="1"
              max="100"
              step="1"
              value={tokenMillions}
              onChange={(e) => setTokenMillions(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-200 rounded-full appearance-none cursor-pointer accent-slate-900"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1.5">
              <span>1M ($2.50)</span>
              <span>25M</span>
              <span>50M</span>
              <span>100M ($250)</span>
            </div>
          </div>

          {/* Slider 2 */}
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/70">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-slate-900">Google Veo Video</span>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {videoSeconds} Seconds / mo
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mb-3">
              High-definition generative video inference billed per active second.
            </p>
            <input
              type="range"
              min="0"
              max="600"
              step="10"
              value={videoSeconds}
              onChange={(e) => setVideoSeconds(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-200 rounded-full appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1.5">
              <span>0s</span>
              <span>120s (~20 clips)</span>
              <span>300s (~50 clips)</span>
              <span>600s ($90.00)</span>
            </div>
          </div>

          {/* Slider 3 */}
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/70">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold text-slate-900">Image Generation Units</span>
              </div>
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                {imageUnits} Images / mo
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mb-3">
              Photorealistic rendering and image editing pipelines.
            </p>
            <input
              type="range"
              min="0"
              max="2000"
              step="50"
              value={imageUnits}
              onChange={(e) => setImageUnits(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-200 rounded-full appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1.5">
              <span>0 units</span>
              <span>500 units</span>
              <span>1000 units</span>
              <span>2000 units ($80.00)</span>
            </div>
          </div>
        </div>

        {/* Right Summary Card */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl bg-[radial-gradient(circle_at_50%_20%,rgba(219,234,254,0.55),rgba(248,250,252,0.95)_80%)] border border-slate-200/80">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
              <div>
                <span className="text-[11px] font-medium text-slate-500 block">
                  Commercial Estimate
                </span>
                <span className="text-sm font-bold text-slate-900">
                  Monthly Quota Summary
                </span>
              </div>
              <div className="flex rounded-full border border-slate-200 bg-white p-0.5">
                <button
                  type="button"
                  onClick={() => setCurrency("PKR")}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${currency === "PKR"
                    ? "bg-[#111111] text-white"
                    : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  PKR
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${currency === "USD"
                    ? "bg-[#111111] text-white"
                    : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  USD
                </button>
              </div>
            </div>

            <div className="py-5 border-b border-slate-200/80">
              <span className="text-xs text-slate-500 block mb-1">
                Estimated Monthly Total
              </span>
              <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight tabular-nums">
                    {currency === "PKR"
                        ? `PKR ${totalPkr.toLocaleString()}`
                        : `$${totalUsd.toFixed(2)}`}
                  </span>
                  <span className="text-xs text-slate-500">/ month</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Includes {tokenMillions}M tokens, {videoSeconds}s Veo video, and {imageUnits} images.
              </p>
            </div>

            <div className="py-4 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>LLM Text Tokens ({tokenMillions}M)</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {currency === "PKR"
                        ? `PKR ${Math.round(tokenCostUsd * USD_TO_PKR_RATE).toLocaleString()}`
                        : `$${tokenCostUsd.toFixed(2)}`}
                  </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Google Veo Video ({videoSeconds}s)</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {currency === "PKR"
                        ? `PKR ${Math.round(videoCostUsd * USD_TO_PKR_RATE).toLocaleString()}`
                        : `$${videoCostUsd.toFixed(2)}`}
                  </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Media Generation ({imageUnits} img)</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {currency === "PKR"
                        ? `PKR ${Math.round(imageCostUsd * USD_TO_PKR_RATE).toLocaleString()}`
                        : `$${imageCostUsd.toFixed(2)}`}
                  </span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Edge Routing &amp; Caching</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {currency === "PKR"
                        ? `PKR ${Math.round(platformFeeUsd * USD_TO_PKR_RATE).toLocaleString()}`
                        : `$${platformFeeUsd.toFixed(2)}`}
                  </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Recommended Tier</span>
              <span className="font-bold text-slate-900 capitalize bg-sky-50 text-sky-700 px-2.5 py-0.5 rounded-full border border-sky-200">
                {recommendedPlan} Package
              </span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200/80 space-y-2.5">
            {isSubmitted ? (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Quota request submitted for admin review.</span>
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setIsSadaPayOpen(true)}
                  className="w-full rounded-full bg-[#02AAB0] hover:bg-[#008f94] text-white text-xs font-semibold h-11 px-4 inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span className="tabular-nums">
                    Checkout via Safepay / SadaPay (PKR {totalPkr.toLocaleString()})
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleRequestAllocation}
                  className="w-full rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-semibold h-10 px-4 transition-colors cursor-pointer"
                >
                  Request Custom Enterprise Invoice
                </button>
              </div>
            )}
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Safepay 3DS • PayFast • SadaPay / Raast PKR</span>
            </div>
          </div>
        </div>
      </div>

      <SadaPayCheckoutModal
        isOpen={isSadaPayOpen}
        onClose={() => setIsSadaPayOpen(false)}
        planName={`${recommendedPlan.charAt(0).toUpperCase()}${recommendedPlan.slice(1)} Tier (${tokenMillions}M Tokens)`}
        amountPkr={totalPkr}
        amountUsd={totalUsd}
        tokensAllocated={tokenMillions * 1_000_000}
      />
    </div>
  );
}
