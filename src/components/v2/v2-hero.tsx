"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { animate, stagger } from "animejs";
import { MoreVertical, Pause, Play, Star } from "lucide-react";
import { ClientOrbitalField } from "@/components/animations/client-orbital-field";

const ORBIT_PODS = [
  // Left Hemisphere Pods (matching exact visual coordinates from reference)
  {
    id: "slack",
    pos: "top-[9%] left-[17%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect x="9" y="3" width="2.5" height="7" rx="1.25" fill="#36C5F0" />
        <rect x="13" y="3" width="2.5" height="9" rx="1.25" fill="#2EB67D" />
        <rect x="3" y="9" width="7" height="2.5" rx="1.25" fill="#E01E5A" />
        <rect x="3" y="13" width="9" height="2.5" rx="1.25" fill="#ECB22E" />
        <rect x="14" y="12.5" width="7" height="2.5" rx="1.25" fill="#2EB67D" />
        <rect x="12.5" y="14" width="2.5" height="7" rx="1.25" fill="#36C5F0" />
      </svg>
    ),
  },
  {
    id: "gemini",
    pos: "top-[28%] left-[7%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="12" cy="12" r="2.5" fill="#10B981" />
      </svg>
    ),
  },
  {
    id: "meta",
    pos: "top-[44%] left-[20%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0284C7]" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M4.5 14.5C4.5 11 7 8 9.5 8c2 0 3.2 2.2 5 5.2C16.1 15.8 17 17 18.5 17 20 17 21 15.6 21 13.8c0-2.6-2.2-5.8-4.5-5.8-2 0-3.2 2.2-5 5.2C9.9 15.8 9 17 7.5 17 5.8 17 4.5 15.8 4.5 14.5Z" />
      </svg>
    ),
  },
  {
    id: "alert",
    pos: "bottom-[26%] left-[4%]",
    glyph: (
      <div className="w-7 h-7 rounded-full bg-[#FACC15] flex items-center justify-center text-[#111111] font-extrabold text-xs">
        NX
      </div>
    ),
  },
  {
    id: "ads",
    pos: "bottom-[16%] left-[21%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M5 19L12 5l7 14" stroke="#3B82F6" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="6" cy="18" r="2.2" fill="#FBBF24" />
        <circle cx="18" cy="18" r="2.2" fill="#10B981" />
      </svg>
    ),
  },
  // Right Hemisphere Pods
  {
    id: "anthropic",
    pos: "top-[8%] right-[17%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#F97316]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M7 4.5l10 15" />
      </svg>
    ),
  },
  {
    id: "aws",
    pos: "top-[27%] right-[7%]",
    glyph: (
      <div className="flex flex-col items-center">
        <span className="text-[10px] font-extrabold tracking-tight text-slate-900 leading-none">
          aws
        </span>
        <span className="w-4 h-0.5 rounded-full bg-amber-500 mt-0.5" />
      </div>
    ),
  },
  {
    id: "safepay",
    pos: "top-[44%] right-[20%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0EA5E9]" fill="currentColor">
        <path d="M5 6h14v3H5V6Zm0 5h10v3H5v-3Zm0 5h6v3H5v-3Z" />
      </svg>
    ),
  },
  {
    id: "clickup",
    pos: "bottom-[27%] right-[4%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M6 11l6-5 6 5" stroke="#0284C7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 15.5c1.3 1.7 3.1 2.5 5 2.5s3.7-.8 5-2.5" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "cube",
    pos: "bottom-[15%] right-[19%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="#0284C7" strokeWidth="1.6" />
      </svg>
    ),
  },
];

const HERO_DECK = [
  {
    id: "deck-1",
    initials: "WC",
    bg: "bg-sky-600",
    name: "Gemini 3.8 Flash routed to US-WEST-01",
    meta: "2 min ago • 18ms TTFT • 200 OK",
    statusDot: false,
    hasMenu: false,
  },
  {
    id: "deck-2",
    initials: "MJ",
    bg: "bg-slate-900",
    name: "Production Key nx_live_98b4",
    meta: "2,500 RPM guardrail • @core-gateway",
    statusDot: true,
    hasMenu: true,
  },
  {
    id: "deck-3",
    initials: "SP",
    bg: "bg-emerald-600",
    name: "Safepay PKR Settlement",
    meta: "Approved 75,000,000 tokens for Growth Pool...",
    statusDot: false,
    hasMenu: false,
  },
];

const PARTNER_LOGOS = [
  { label: "Google", className: "font-semibold tracking-tight text-lg" },
  { label: "airbnb", className: "font-semibold tracking-tight text-base" },
  { label: "coinbase", className: "font-bold tracking-tight text-base" },
  { label: "Notion", className: "font-semibold tracking-tight text-base" },
  { label: "GUMROAD", className: "font-extrabold tracking-wide text-xs uppercase" },
  { label: "PayPal", className: "font-bold italic tracking-tight text-base" },
  { label: "upwork", className: "font-bold tracking-tight text-base" },
  { label: "shopify", className: "font-semibold tracking-tight text-base" },
  { label: "stripe", className: "font-extrabold tracking-tight text-base" },
  { label: "zoom", className: "font-bold tracking-tight text-base" },
];

export function V2Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".v2-hero-stagger",
        { opacity: 0.92, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "all",
        }
      );

      gsap.fromTo(
        ".v2-orbit-pod",
        { opacity: 0.9, scale: 0.88 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.045,
          ease: "back.out(1.4)",
          clearProps: "all",
        }
      );

      gsap.to(".v2-orbit-arcs", {
        rotation: 360,
        duration: 90,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !stackRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = stackRef.current.querySelectorAll(".v2-deck-item");
    if (!cards.length) return;

    const anim = animate(cards, {
      translateY: [10, 0],
      opacity: [0.6, 1],
      delay: stagger(70),
      duration: 420,
      ease: "outExpo",
    });

    return () => {
      anim.revert();
    };
  }, [offset]);

  useEffect(() => {
    if (paused || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setOffset((prev) => (prev + 1) % HERO_DECK.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused]);

  const orderedCards = [0, 1, 2].map(
    (idx) => HERO_DECK[(offset + idx) % HERO_DECK.length]
  );

  return (
    <section
      ref={sectionRef}
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 bg-white overflow-hidden"
    >
      {/* Subtle Three.js WebGL orbital starlight backdrop */}
      <ClientOrbitalField
        paused={paused}
        className="absolute inset-0 w-full h-full opacity-65"
      />

      {/* Exact concentric hairline rings & sky-blue orbital arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <svg viewBox="0 0 1200 720" className="w-[1160px] max-w-none h-[720px]" fill="none">
          {[190, 290, 390, 495, 595].map((r) => (
            <circle key={r} cx="600" cy="310" r={r} stroke="#EDF0F5" strokeWidth="1" />
          ))}
          <g className="v2-orbit-arcs">
            <path d="M 310 310 A 290 290 0 0 1 395 105" stroke="#2563EB" strokeWidth="1.4" opacity="0.65" />
            <path d="M 885 250 A 290 290 0 0 1 885 370" stroke="#3B82F6" strokeWidth="1.4" opacity="0.65" />
            <path d="M 210 310 A 390 390 0 0 0 275 530" stroke="#60A5FA" strokeWidth="1.2" opacity="0.5" />
          </g>
        </svg>
      </div>

      {/* 10 Floating Circular Icon Pods around the Hero */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 max-w-6xl mx-auto"
      >
        {ORBIT_PODS.map((pod) => (
          <div
            key={pod.id}
            className={`v2-orbit-pod absolute ${pod.pos} w-12 h-12 rounded-full bg-white border border-slate-100 shadow-[0_10px_28px_-6px_rgba(15,23,42,0.12)] flex items-center justify-center`}
          >
            {pod.glyph}
          </div>
        ))}
      </div>

      {/* Center Hero Copy & Stacked Activity Cards */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        {/* Trust Ratings Line */}
        <div className="v2-hero-stagger inline-flex items-center justify-center gap-3 text-xs font-medium text-slate-600 mb-5">
          <span className="inline-flex items-center gap-1.5">
            <span className="font-extrabold text-[13px] bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853] bg-clip-text text-transparent">
              G
            </span>
            <strong className="text-slate-900 font-semibold">4.9</strong>
            <span className="text-slate-500">Google</span>
          </span>
          <span className="text-slate-300">|</span>
          <span className="inline-flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
            <strong className="text-slate-900 font-semibold">99.99%</strong>
            <span className="text-slate-500">SLA</span>
          </span>
        </div>

        {/* Tight Center H1 */}
        <h1 className="v2-hero-stagger font-sans text-4xl sm:text-5xl md:text-[4rem] font-extrabold tracking-[-0.035em] text-[#111111] leading-[1.06] mb-4">
          AI-powered gateway to
          <br />
          stay organized
        </h1>

        <p className="v2-hero-stagger text-base sm:text-lg font-medium text-slate-600 max-w-xl mx-auto leading-[1.65] mb-7">
          From single prompts to enterprise scale, route Gemini, GPT-4o, and Claude in one place and keep your engineering team moving forward.
        </p>

        {/* Paired Pill Action Buttons */}
        <div className="v2-hero-stagger flex flex-col sm:flex-row items-center justify-center gap-2.5 mb-11">
          <Link
            href="/signup"
            className="w-full sm:w-auto rounded-lg bg-[#111111] hover:bg-slate-800 text-white text-xs sm:text-[13px] font-semibold px-5 py-2.5 shadow-sm transition-colors"
          >
            Get started free
          </Link>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs sm:text-[13px] font-semibold px-5 py-2.5 transition-colors"
          >
            Open console
          </Link>
        </div>

        {/* Stacked 3-Card Notification Deck over Soft Sky-Blue Halo */}
        <div className="v2-hero-stagger relative max-w-[400px] mx-auto">
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(125,211,252,0.45)_0%,rgba(191,219,254,0.22)_45%,transparent_72%)] blur-2xl pointer-events-none"
          />

          <div ref={stackRef} className="relative space-y-2">
            {orderedCards.map((card, i) => (
              <div
                key={card.id}
                className={`v2-deck-item mx-auto flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-100 px-3.5 py-2.5 text-left shadow-[0_12px_30px_-8px_rgba(15,23,42,0.1)] ${
                  i === 0
                    ? "w-full"
                    : i === 1
                    ? "w-[88%]"
                    : "w-[74%] opacity-85"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative shrink-0">
                    <div
                      className={`w-8 h-8 rounded-full ${card.bg} text-white text-[11px] font-bold flex items-center justify-center`}
                    >
                      {card.initials}
                    </div>
                    {card.statusDot && (
                      <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-slate-900 truncate">
                      {card.name}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {card.meta}
                    </p>
                  </div>
                </div>
                {card.hasMenu && (
                  <MoreVertical className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-slate-200 px-3 py-1 text-[11px] font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {paused ? (
                <>
                  <Play className="w-3 h-3 text-emerald-600" />
                  <span>Resume live feed</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" />
                  <span>Pause live feed</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Monochrome Trusted Strip matching exact reference bottom row */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 mt-16 text-center">
        <p className="text-[11px] font-medium text-slate-400 mb-5">
          Trusted by 200,000+ API teams worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-7 sm:gap-x-9 gap-y-3 text-slate-400">
          {PARTNER_LOGOS.map((brand) => (
            <span
              key={brand.label}
              className={`${brand.className} text-slate-400 hover:text-slate-700 transition-colors`}
            >
              {brand.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
