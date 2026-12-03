"use client";

import React from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { Eye, EyeOff, Globe } from "lucide-react";
import { NexoraBrandLogo, NexoraLogoGlyph } from "@/components/layout/nexora-logo";

/** Shared minimal soft-surface input class matching the auth layout aesthetic. */
export const AUTH_INPUT_CLASS =
  "w-full h-11 rounded-xl bg-[#ECEEF2]/90 hover:bg-[#ECEEF2] focus:bg-white border border-transparent focus:border-slate-300 px-4 text-sm font-medium text-[#0F172A] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-all";

export interface AuthPasswordInputProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: "current-password" | "new-password";
  showPassword: boolean;
  onTogglePassword?: () => void;
}

/**
 * Shared password field with accessible label and optional visibility toggle.
 */
export function AuthPasswordInput({
  id,
  label,
  placeholder,
  value,
  onChange,
  autoComplete,
  showPassword,
  onTogglePassword,
}: AuthPasswordInputProps) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={showPassword ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className={`${AUTH_INPUT_CLASS} ${onTogglePassword ? "pr-11" : ""}`}
        />
        {onTogglePassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );
}

export interface AuthSplitShellProps {
  /** Top-right switch prompt text, e.g. "Already have an account?" */
  switchPrompt: string;
  /** Top-right switch button label, e.g. "Login" or "Sign up" */
  switchLabel: string;
  /** Top-right switch route destination */
  switchHref: string;
  /** Small rounded icon displayed above the form heading */
  headerIcon: React.ReactNode;
  /** Main centered form title */
  title: string;
  /** Concise subtitle below the form title */
  subtitle: string;
  /** Right visual panel headline line 1 */
  showcaseHeadingLine1: string;
  /** Right visual panel headline line 2 */
  showcaseHeadingLine2: string;
  /** Right visual panel description */
  showcaseDescription: string;
  /** Primary live task text inside the bottom translucent status card */
  showcaseActiveTask: string;
  /** Form contents rendered in the left panel */
  children: React.ReactNode;
}

const KEYCAP_GRID = Array.from({ length: 16 }, (_, idx) => idx);
const HERO_TILE_INDEX = 6;

/**
 * Shared split-panel authentication shell pairing a minimal centered email/password
 * form on the left with a luminous white-to-cobalt isometric showcase on the right.
 */
export function AuthSplitShell({
  switchPrompt,
  switchLabel,
  switchHref,
  headerIcon,
  title,
  subtitle,
  showcaseHeadingLine1,
  showcaseHeadingLine2,
  showcaseDescription,
  showcaseActiveTask,
  children,
}: AuthSplitShellProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#ECEEF2] sm:p-4 lg:p-6 flex items-stretch justify-center font-sans text-[#0F172A] selection:bg-sky-100 selection:text-sky-900">
        <div className="w-full max-w-[1380px] min-h-screen sm:min-h-[760px] rounded-none sm:rounded-[28px] bg-[#F7F8FA] border border-white/95 shadow-[0_28px_80px_-24px_rgba(15,23,42,0.14)] p-2.5 sm:p-3 grid grid-cols-1 lg:grid-cols-2 gap-3 overflow-hidden">
          {/* Left Panel: Clean Centered Form */}
          <div className="flex flex-col justify-between rounded-[20px] bg-[#F7F8FA] px-5 sm:px-8 py-5 sm:py-6">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/"
                aria-label="Nexora AI Home"
                className="inline-flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-xl p-1 -ml-1"
              >
                <NexoraBrandLogo size="md" subtitle="Enterprise" />
              </Link>

              <div className="flex items-center gap-2.5 text-xs">
                <span className="hidden sm:inline font-medium text-slate-500">
                  {switchPrompt}
                </span>
                <Link
                  href={switchHref}
                  className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200/90 text-xs font-semibold text-[#0F172A] shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-colors"
                >
                  {switchLabel}
                </Link>
              </div>
            </div>

            {/* Centered Form Content */}
            <motion.main
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[356px] mx-auto my-auto py-8 sm:py-10"
            >
              <div className="text-center mb-7">
                <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200/80 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.12)] flex items-center justify-center mx-auto mb-5 text-slate-700">
                  {headerIcon}
                </div>
                <h1 className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.03em] text-[#0F172A] leading-tight">
                  {title}
                </h1>
                <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-slate-500 leading-relaxed">
                  {subtitle}
                </p>
              </div>

              {children}
            </motion.main>

            {/* Bottom Metadata Row */}
            <footer className="flex items-center justify-between text-[11px] font-medium text-slate-400 pt-2">
              <span>© {new Date().getFullYear()} Nexora AI</span>
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Globe className="w-3.5 h-3.5 text-slate-400" />
                <span>ENG</span>
              </span>
            </footer>
          </div>

          {/* Right Panel: Luminous Gradient Showcase */}
          <div
            aria-hidden="true"
            className="hidden lg:flex relative rounded-[20px] overflow-hidden flex-col justify-between p-10 xl:p-12 select-none border border-white/80"
            style={{
              background:
                "linear-gradient(162deg, #FFFFFF 0%, #F7FAFF 28%, #C9DDFF 58%, #6D95FF 88%, #4F7BFF 100%)",
            }}
          >
            {/* Top-left Showcase Copy */}
            <div className="relative z-10 max-w-md">
              <h2 className="text-[2rem] xl:text-[2.25rem] font-semibold tracking-[-0.03em] text-[#0F172A] leading-[1.16]">
                {showcaseHeadingLine1}
                <br />
                {showcaseHeadingLine2}
              </h2>
              <p className="mt-4 text-sm font-medium text-slate-600/95 leading-[1.6] max-w-[340px]">
                {showcaseDescription}
              </p>
            </div>

            {/* Isometric Translucent Tile Grid & Raised Hero Brand Tile */}
            <div className="pointer-events-none relative flex-1 flex items-center justify-end overflow-visible my-4">
              <div
                className="grid grid-cols-4 gap-3.5 -mr-14 -mt-4"
                style={{
                  transform: "perspective(950px) rotateX(48deg) rotateZ(-36deg)",
                }}
              >
                {KEYCAP_GRID.map((tileIdx) => {
                  const isHeroTile = tileIdx === HERO_TILE_INDEX;
                  if (isHeroTile) {
                    return (
                      <motion.div
                        key={tileIdx}
                        animate={{ y: [-3, 3, -3] }}
                        transition={{
                          duration: 4.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#5B87FF] to-[#2F5BFF] border border-white/40 shadow-[0_20px_36px_-8px_rgba(37,79,235,0.6),0_6px_0_#2044C8] flex items-center justify-center text-white"
                      >
                        <NexoraLogoGlyph className="w-9 h-9 text-white" />
                      </motion.div>
                    );
                  }

                  return (
                    <div
                      key={tileIdx}
                      className="w-20 h-20 rounded-2xl bg-white/55 backdrop-blur-sm border border-white/85 shadow-[0_10px_24px_-10px_rgba(100,130,200,0.22),inset_0_1px_0_rgba(255,255,255,0.9)]"
                    />
                  );
                })}
              </div>
            </div>

            {/* Bottom Frosted Live Workflow Cards */}
            <div className="relative z-10 space-y-2.5 max-w-[490px] w-full mx-auto">
              {/* Active Row */}
              <div className="rounded-2xl bg-white/22 backdrop-blur-md border border-white/40 px-4 py-3.5 flex items-center justify-between gap-4 shadow-[0_12px_32px_-12px_rgba(30,58,138,0.25)]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-white/25 border border-white/45 flex items-center justify-center shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#ffffff]" />
                  </span>
                  <p className="text-xs font-medium text-white/95 leading-snug line-clamp-2">
                    {showcaseActiveTask}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0 text-[11px] font-medium text-white/90">
                  <span>Routing...</span>
                  <span className="w-2 h-2 rounded-full bg-orange-400 ring-4 ring-orange-400/25" />
                </div>
              </div>

              {/* Completed Row */}
              <div className="rounded-2xl bg-white/14 backdrop-blur-md border border-white/28 px-4 py-3.5 flex items-center justify-between gap-4 opacity-85">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-white/20 border border-white/35 flex items-center justify-center shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/90" />
                  </span>
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-24 rounded-full bg-white/35" />
                    <div className="h-1.5 w-36 rounded-full bg-white/20" />
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 text-[11px] font-medium text-white/85">
                  <span>Done</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
                </div>
              </div>

              {/* Faded Third Row */}
              <div className="rounded-2xl bg-white/8 backdrop-blur-sm border border-white/15 px-4 py-3 flex items-center justify-between gap-4 opacity-50">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-white/75" />
                  </span>
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-20 rounded-full bg-white/25" />
                    <div className="h-1.5 w-32 rounded-full bg-white/15" />
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 text-[11px] font-medium text-white/70">
                  <span>Verified</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-300/70" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
