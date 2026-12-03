"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DesktopNavItem {
  label: string;
  href: string;
  badge?: string;
  hasChevron?: boolean;
}

export interface DesktopNavLinksProps {
  items: readonly DesktopNavItem[];
  pathname: string | null;
  layoutScope?: string;
  className?: string;
}

const SHUTTER_CURTAIN_EASE = [0.77, 0, 0.175, 1] as const;
const TEXT_FLIP_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Shared desktop navigation strip with split vertical shutter curtain hovers,
 * vertical slot text flip animations, active route highlight, and reliable
 * stacking isolation so effects always render cleanly above the header bar.
 */
export function DesktopNavLinks({
  items,
  pathname,
  className,
}: DesktopNavLinksProps) {
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <nav
        aria-label="Primary"
        onMouseLeave={() => setHoveredHref(null)}
        className={cn("hidden md:flex items-center gap-1 lg:gap-1.5", className)}
      >
        {items.map((link) => {
          const isActive = pathname === link.href;
          const isHovered = hoveredHref === link.href;

          return (
            <Link
              key={link.label}
              href={link.href}
              onMouseEnter={() => setHoveredHref(link.href)}
              onFocus={() => setHoveredHref(link.href)}
              onBlur={() => setHoveredHref(null)}
              className={cn(
                "group relative isolate overflow-hidden px-3.5 py-2 rounded-full text-sm tracking-[-0.01em] inline-flex items-center gap-1.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
                isActive
                  ? "text-[#111111] font-bold"
                  : isHovered
                    ? "text-[#111111] font-semibold"
                    : "text-slate-600 font-semibold"
              )}
            >
              {/* Persistent subtle border/pill for active route */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 rounded-full bg-slate-100/95 border border-slate-200/80"
                />
              )}

                {/* Split 2-blade vertical shutter curtain fill on hover */ }
                < motion.span
                aria-hidden="true"
              initial={false}
              animate={{
                scaleY: isHovered ? 1 : 0,
                opacity: isHovered ? 1 : 0,
              }}
              transition={{ duration: 0.24, ease: SHUTTER_CURTAIN_EASE }}
              style={{ originY: 0 }}
              className="pointer-events-none absolute inset-x-0 top-0 bottom-1/2 z-0 bg-slate-100"
              />
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  scaleY: isHovered ? 1 : 0,
                  opacity: isHovered ? 1 : 0,
                }}
                transition={{ duration: 0.24, delay: 0.025, ease: SHUTTER_CURTAIN_EASE }}
                style={{ originY: 1 }}
                className="pointer-events-none absolute inset-x-0 top-1/2 bottom-0 z-0 bg-slate-100"
              />

              {/* Crisp shutter hairline border reveal */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 z-0 rounded-full border transition-opacity duration-200",
                  isHovered ? "border-slate-300/80 opacity-100" : "border-transparent opacity-0"
                )}
              />

              {/* Shutter vertical text-slot flip inside overflow-hidden mask */}
              <span className="relative z-10 inline-flex flex-col h-[1.25em] overflow-hidden leading-[1.25em]">
                <motion.span
                  initial={false}
                  animate={{ y: isHovered ? "-100%" : "0%" }}
                  transition={{ duration: 0.24, ease: TEXT_FLIP_EASE }}
                  className="block will-change-transform"
                >
                  {link.label}
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ y: isHovered ? "-100%" : "0%" }}
                  transition={{ duration: 0.24, ease: TEXT_FLIP_EASE }}
                  className="block font-bold text-[#111111] will-change-transform"
                >
                  {link.label}
                </motion.span>
              </span>

              {link.hasChevron && (
                <ChevronDown
                  aria-hidden="true"
                  className="relative z-10 w-3.5 h-3.5 text-slate-400 transition-transform duration-200 group-hover:rotate-180 group-hover:text-[#111111]"
                />
              )}

              {link.badge && (
                <span className="relative z-10 text-[0.625rem] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200 transition-colors duration-200 group-hover:bg-sky-100 group-hover:border-sky-300">
                  {link.badge}
                </span>
              )}

                {/* Bottom shutter bar sweep */}
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  scaleX: isHovered || isActive ? 1 : 0,
                  opacity: isHovered || isActive ? 1 : 0,
                }}
                transition={{ duration: 0.22, ease: TEXT_FLIP_EASE }}
                className="pointer-events-none absolute bottom-1 left-3.5 right-3.5 z-10 h-[2px] origin-center rounded-full bg-[#111111]"
              />
            </Link>
          );
        })}
      </nav>
    </MotionConfig>
  );
}

export interface DesktopAuthActionsProps {
  signInHref?: string;
  getStartedHref?: string;
  signInLabel: string;
  getStartedLabel: string;
  variant?: "pill" | "rounded";
  className?: string;
}

/**
 * Shared desktop Sign in / Get started buttons with dual-blade shutter curtain
 * fills, vertical text flip, sheen sweep, and arrow glide on hover.
 */
export function DesktopAuthActions({
  signInHref = "/login",
  getStartedHref = "/signup",
  signInLabel,
  getStartedLabel,
  variant = "pill",
  className,
}: DesktopAuthActionsProps) {
  const radiusClass = variant === "pill" ? "rounded-full" : "rounded-lg";

  return (
    <div className={cn("hidden md:flex items-center gap-2.5 shrink-0", className)}>
      <Link
        href={signInHref}
        className={cn(
          "group relative isolate overflow-hidden inline-flex items-center justify-center px-4 py-2 text-sm font-semibold tracking-[-0.01em] text-slate-800 hover:text-[#111111] border border-slate-200 hover:border-slate-400 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0",
          radiusClass
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 bottom-1/2 z-0 origin-top scale-y-0 bg-slate-100 transition-transform duration-200 ease-out group-hover:scale-y-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 bottom-0 z-0 origin-bottom scale-y-0 bg-slate-100 transition-transform duration-200 delay-[25ms] ease-out group-hover:scale-y-100"
        />
        <span className="relative z-10 inline-flex flex-col h-[1.3em] overflow-hidden leading-[1.3em]">
          <span className="block transition-transform duration-200 ease-out group-hover:-translate-y-full">
            {signInLabel}
          </span>
          <span
            aria-hidden="true"
            className="block font-bold text-[#111111] transition-transform duration-200 ease-out group-hover:-translate-y-full"
          >
            {signInLabel}
          </span>
        </span>
      </Link>

      <Link
        href={getStartedHref}
        className={cn(
          "group relative isolate overflow-hidden inline-flex items-center gap-1.5 px-5 py-2 text-sm font-bold tracking-[-0.01em] bg-[#111111] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0",
          radiusClass
        )}
      >
        {/* Shutter slate-800 curtain + subtle highlight sweep */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 origin-bottom scale-y-0 bg-slate-800 transition-transform duration-200 ease-out group-hover:scale-y-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
        />
        <span className="relative z-10 inline-flex flex-col h-[1.3em] overflow-hidden leading-[1.3em]">
          <span className="block transition-transform duration-200 ease-out group-hover:-translate-y-full">
            {getStartedLabel}
          </span>
          <span
            aria-hidden="true"
            className="block transition-transform duration-200 ease-out group-hover:-translate-y-full"
          >
            {getStartedLabel}
          </span>
        </span>
        <ArrowRight
          aria-hidden="true"
          className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
        />
      </Link>
    </div>
  );
}
