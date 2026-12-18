"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SITE_TEXT } from "@/content/site-text";
import { GsapSplitText } from "@/components/animations/gsap-split-text";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = SITE_TEXT.faq.items;

  return (
    <section
      id="faq"
      className="relative py-20 sm:py-24 bg-transparent border-b border-slate-200/80 font-sans overflow-hidden"
    >
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-slate-700 shadow-2xs mb-4">
            <span>Common Questions</span>
          </div>
          <GsapSplitText
            text={SITE_TEXT.faq.heading}
            className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-tight"
          />
          <p className="mt-3.5 text-base font-medium text-slate-700 leading-[1.65]">
            {SITE_TEXT.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/95 overflow-hidden shadow-[0_12px_32px_rgba(15,23,42,0.05)] hover:border-slate-300 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <span className="text-sm font-semibold text-slate-900">
                    {faq.q}
                  </span>
                  <div className="w-7 h-7 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-700 shrink-0">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
