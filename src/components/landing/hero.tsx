"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { animate, stagger } from "animejs";
import {
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
} from "lucide-react";
import { ClientOrbitalField } from "@/components/animations/client-orbital-field";
import TechText from "@/components/ui/tech-text";
import { SITE_TEXT } from "@/content/site-text";

interface OrbitNode {
  id: string;
  label: string;
  color: string;
  bg: string;
  positionClass: string;
  glyph: React.ReactNode;
}

const ORBIT_NODES: OrbitNode[] = [
  {
    id: "gemini",
    label: "Google Gemini",
    color: "#2563EB",
    bg: "#EFF6FF",
    positionClass: "top-[8%] left-[4%] xl:left-[8%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path
          d="M12 2C12.8 7.6 16.4 11.2 22 12C16.4 12.8 12.8 16.4 12 22C11.2 16.4 7.6 12.8 2 12C7.6 11.2 11.2 7.6 12 2Z"
          fill="url(#gemGrad)"
        />
        <defs>
          <linearGradient id="gemGrad" x1="2" y1="2" x2="22" y2="22">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#0284C7" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "openai",
    label: "OpenAI GPT-4o",
    color: "#111111",
    bg: "#F8FAFC",
    positionClass: "top-[34%] left-[2%] xl:left-[4%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="7" />
        <path d="M12 5v14M5 12h14M7.2 7.2l9.6 9.6M16.8 7.2l-9.6 9.6" />
      </svg>
    ),
  },
  {
    id: "meta",
    label: "Llama Mesh",
    color: "#0284C7",
    bg: "#F0F9FF",
    positionClass: "top-[53%] left-[6%] xl:left-[11%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0284C7]" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4.5 14.5C4.5 11 7 8 9.5 8c2 0 3.2 2.2 5 5.2C16.1 15.8 17 17 18.5 17 20 17 21 15.6 21 13.8c0-2.6-2.2-5.8-4.5-5.8-2 0-3.2 2.2-5 5.2C9.9 15.8 9 17 7.5 17 5.8 17 4.5 15.8 4.5 14.5Z" />
      </svg>
    ),
  },
  {
    id: "supabase",
    label: "Supabase RLS",
    color: "#059669",
    bg: "#ECFDF5",
    positionClass: "bottom-[16%] left-[5%] sm:left-[8%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#10B981]" fill="currentColor">
        <path d="M13.3 21.3c-.5.7-1.6.3-1.6-.5v-7.5h7.6c1 0 1.5 1.1.9 1.9l-6.9 6.1ZM10.7 2.7c.5-.7 1.6-.3 1.6.5v7.5H4.7c-1 0-1.5-1.1-.9-1.9l6.9-6.1Z" />
      </svg>
    ),
  },
  {
    id: "veo",
    label: "Google Veo",
    color: "#D97706",
    bg: "#FFFBEB",
    positionClass: "bottom-[14%] left-[24%] sm:left-[26%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#F59E0B]" fill="currentColor">
        <path d="M4 6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm15 2.5 3.2-1.8a.6.6 0 0 1 .8.5v9.6a.6.6 0 0 1-.8.5L19 15.5v-7Z" />
      </svg>
    ),
  },
  {
    id: "anthropic",
    label: "Claude 3.5",
    color: "#EA580C",
    bg: "#FFF7ED",
    positionClass: "top-[8%] right-[4%] xl:right-[8%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#EA580C]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
      </svg>
    ),
  },
  {
    id: "aws",
    label: "Edge Anycast",
    color: "#0F172A",
    bg: "#F8FAFC",
    positionClass: "top-[34%] right-[2%] xl:right-[4%]",
    glyph: (
      <span className="text-[11px] font-extrabold tracking-tight text-[#0F172A]">EDGE</span>
    ),
  },
  {
    id: "sadapay",
    label: "SadaPay / Raast",
    color: "#02AAB0",
    bg: "#ECFEFF",
    positionClass: "top-[53%] right-[6%] xl:right-[11%]",
    glyph: (
      <span className="text-[11px] font-extrabold tracking-tight text-[#02AAB0]">PKR</span>
    ),
  },
  {
    id: "safepay",
    label: "Safepay 3DS",
    color: "#0284C7",
    bg: "#F0F9FF",
    positionClass: "bottom-[16%] right-[5%] sm:right-[8%]",
    glyph: (
      <ShieldCheck className="w-5 h-5 text-[#0284C7]" />
    ),
  },
  {
    id: "vercel",
    label: "Edge Runtime",
    color: "#111111",
    bg: "#F8FAFC",
    positionClass: "bottom-[14%] right-[24%] sm:right-[26%]",
    glyph: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#111111]" fill="currentColor">
        <path d="M12 3L22 20H2L12 3Z" />
      </svg>
    ),
  },
];

const ACTIVITY_EVENTS = [
  {
    id: "evt-1",
    avatarBg: "bg-sky-600",
    initials: "GX",
    title: "Gemini 3.8 Flash routed to US-WEST-01",
    subtitle: "18ms latency • 1,420 tokens • 200 OK",
    badge: "LIVE",
  },
  {
    id: "evt-2",
    avatarBg: "bg-[#02AAB0]",
    initials: "SP",
    title: "Safepay & SadaPay quota activated",
    subtitle: "75,000,000 tokens • Growth Tier • PKR",
    badge: "PAID",
  },
  {
    id: "evt-3",
    avatarBg: "bg-[#0F172A]",
    initials: "NX",
    title: "Scoped key nx_live_98b4... provisioned",
    subtitle: "SHA-256 salted • 2,500 RPM guardrail",
    badge: "RLS",
  },
  {
    id: "evt-4",
    avatarBg: "bg-emerald-600",
    initials: "AI",
    title: "OpenAI GPT-4o failover mesh verified",
    subtitle: "0.00% packet drop across 32 edge PoPs",
    badge: "99.99%",
  },
];

const TRUSTED_BRANDS = [
  "Google Cloud",
  "OpenAI",
  "Anthropic",
  "Supabase",
  "Vercel",
  "Safepay",
  "SadaPay",
  "PayFast",
  "Raast",
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeOffset, setActiveOffset] = useState(0);

  // GSAP hero typography + orbital node entrance
  useEffect(() => {
    if (!heroRef.current || typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-gsap-stagger",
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
        ".hero-orbit-node",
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

      gsap.to(".hero-orbit-ring", {
        rotation: 360,
        duration: 95,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Anime.js stacked card deck choreography
  useEffect(() => {
    if (!stackRef.current || typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const cards = stackRef.current.querySelectorAll(".anime-stack-card");
    if (!cards.length) return;

    const anim = animate(cards, {
      translateY: [14, 0],
      opacity: [0.35, 1],
      scale: [0.96, 1],
      delay: stagger(80),
      duration: 520,
      ease: "outExpo",
    });

    return () => {
      anim.revert();
    };
  }, [activeOffset]);

  // Auto-cycle stacked event deck unless paused or reduced-motion
  useEffect(() => {
    if (isPaused || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveOffset((prev) => (prev + 1) % ACTIVITY_EVENTS.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const orderedEvents = [0, 1, 2].map(
    (idx) => ACTIVITY_EVENTS[(activeOffset + idx) % ACTIVITY_EVENTS.length]
  );

  return (
    <section
      ref={heroRef}
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden bg-white border-b border-slate-200/80"
    >
      {/* Soft top sky-blue gradient + interactive Three.js neural field */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_12%,rgba(219,234,254,0.65)_0%,rgba(248,250,255,0.4)_50%,#ffffff_100%)] pointer-events-none"
      />
      <ClientOrbitalField
        paused={isPaused}
        className="absolute inset-0 w-full h-full opacity-90"
      />

      {/* Concentric SVG orbital rings matching the reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <svg
          viewBox="0 0 1200 720"
          className="w-[1200px] max-w-none h-[720px] opacity-80"
          fill="none"
        >
          {[190, 290, 390, 495, 595].map((r, i) => (
            <circle
              key={r}
              cx="600"
              cy="340"
              r={r}
              stroke={i % 2 === 0 ? "#E5E7EB" : "#E2E8F0"}
              strokeWidth="1"
            />
          ))}
          <g className="hero-orbit-ring">
            <path
              d="M 600 50 A 290 290 0 0 1 852 195"
              stroke="#60A5FA"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M 310 340 A 290 290 0 0 1 392 135"
              stroke="#38BDF8"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.65"
            />
            <path
              d="M 990 340 A 390 390 0 0 1 875 615"
              stroke="#3B82F6"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        </svg>
      </div>

      {/* Floating orbital integration & model pods on large viewports */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0 max-w-7xl mx-auto"
      >
        {ORBIT_NODES.map((node) => (
          <div
            key={node.id}
            className={`hero-orbit-node absolute ${node.positionClass} w-12 h-12 rounded-full bg-white border border-slate-200/90 shadow-[0_10px_28px_-8px_rgba(15,23,42,0.14)] flex items-center justify-center transition-transform duration-300`}
            title={node.label}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ backgroundColor: node.bg }}
            >
              {node.glyph}
            </div>
          </div>
        ))}
      </div>

      {/* Center Hero Copy & Stacked Activity Cards */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Trust Ratings Row */}
        <div className="hero-gsap-stagger inline-flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-medium text-slate-600 mb-3 bg-white/85 backdrop-blur-sm border border-slate-200/80 rounded-full px-4 py-1.5 shadow-xs">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <strong className="text-slate-900">{SITE_TEXT.hero.ratingScore}</strong>
            <span>{SITE_TEXT.hero.ratingLabel}</span>
          </span>
          <span className="text-slate-300">|</span>
          <span className="inline-flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
            <strong className="text-slate-900">{SITE_TEXT.hero.uptimeScore}</strong>
            <span>{SITE_TEXT.hero.uptimeLabel}</span>
          </span>
        </div>

        {/* Main Display Headline rendered with interactive React Bits TechText */}
        <h1 className="sr-only">
          {SITE_TEXT.hero.headline.replace(/\n/g, " ")}
        </h1>
        <div
          aria-hidden="true"
          className="hero-gsap-stagger font-sans text-[#0F172A] mb-3 w-full h-[145px] sm:h-[205px] md:h-[238px] lg:h-[260px] relative"
        >
          <TechText
            text={SITE_TEXT.hero.headline}
            fontWeight={800}
            fontSize={76}
            letterSpacing={-0.035}
            color="#0F172A"
            accentColor="#0284C7"
            reveal="letter"
            dashLength={4}
            dashGap={2}
            strokeWidth={1.5}
            specks={15}
            selection
            labels
            draggable
            bounce={0.4}
            clickKick
            intro="none"
            introDuration={2}
            guides={false}
            sweep
            speed={0.9}
            ariaHidden
          />
        </div>

        <p className="hero-gsap-stagger text-base sm:text-lg font-medium text-slate-600 max-w-2xl mx-auto leading-[1.65] mb-8">
          {SITE_TEXT.hero.subtitle}
        </p>

        {/* Pill CTA Buttons */}
        <div className="hero-gsap-stagger flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
          <Link
            href="/signup"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] hover:bg-slate-800 text-white text-sm font-semibold px-6 py-3 shadow-[0_10px_25px_-8px_rgba(15,23,42,0.45)] transition-all"
          >
            <span>{SITE_TEXT.hero.primaryCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-sm font-semibold px-6 py-3 shadow-xs transition-all"
          >
            <Terminal className="w-4 h-4 text-slate-500" />
            <span>{SITE_TEXT.hero.secondaryCta}</span>
          </Link>
        </div>

        {/* Stacked Notification Deck over Soft Sky-Blue Halo */}
        <div className="hero-gsap-stagger relative max-w-md mx-auto">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.45)_0%,rgba(224,231,255,0.25)_45%,transparent_72%)] blur-xl pointer-events-none"
          />

          <div ref={stackRef} className="relative space-y-2.5">
            {orderedEvents.map((evt, index) => (
              <div
                key={evt.id}
                className={`anime-stack-card mx-auto flex items-center justify-between gap-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/80 px-4 py-3 text-left shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] transition-opacity ${
                  index === 0
                    ? "w-full"
                    : index === 1
                    ? "w-[93%] opacity-95"
                    : "w-[85%] opacity-80"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full ${evt.avatarBg} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-xs`}
                  >
                    {evt.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-[13px] font-semibold text-slate-900 truncate">
                      {evt.title}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {evt.subtitle}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                  {evt.badge}
                </span>
              </div>
            ))}
          </div>

          {/* Accessible Pause/Play control for WCAG 2.2.2 */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200 px-3 py-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3 text-emerald-600" />
                  <span>Resume live feed</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 text-slate-500" />
                  <span>Pause live feed</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Trusted Logos Strip */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 mt-16 pt-8 border-t border-slate-100 text-center">
        <p className="text-xs sm:text-sm font-semibold text-slate-500 mb-5">
          {SITE_TEXT.hero.trustedLabel}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-slate-400">
          {TRUSTED_BRANDS.map((brand) => (
            <span
              key={brand}
              className="text-sm sm:text-[15px] font-semibold tracking-tight text-slate-400 hover:text-slate-700 transition-colors"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
