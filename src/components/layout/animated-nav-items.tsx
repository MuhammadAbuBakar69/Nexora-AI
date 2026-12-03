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
  layoutScope: string;
  className?: string;
}

const PILL_SPRING = {
  type: "spring" as const,
  stiffness: 430,
  damping: 32,
  mass: 0.75,
};

/**
 * Shared desktop navigation strip featuring a gliding Framer Motion pill
 * highlight on hover, active-route indicator, and subtle chevron/badge motion.
 */
export function DesktopNavLinks({
  items,
  pathname,
  layoutScope,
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
                "group relative px-3.5 py-1.5 rounded-full text-sm tracking-[-0.01em] inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900",
                isActive
                  ? "text-[#111111] font-bold"
                  : isHovered
                    ? "text-[#111111] font-semibold"
                    : "text-slate-600 font-semibold"
              )}
            >
              {/* Active route persistent pill */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-slate-100 border border-slate-200/70 -z-20"
                />
              )}

              {/* Gliding hover highlight pill */}
              {isHovered && (
                <motion.span
                  layoutId={`${layoutScope}-hover-pill`}
                  aria-hidden="true"
                  transition={PILL_SPRING}
                  className="absolute inset-0 rounded-full bg-slate-100/95 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.08)] -z-10"
                />
              )}

              <span className="relative z-10 inline-block transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                {link.label}
              </span>

              {link.hasChevron && (
                <ChevronDown
                  aria-hidden="true"
                  className="relative z-10 w-3.5 h-3.5 text-slate-400 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-slate-700"
                />
              )}

              {link.badge && (
                <span className="relative z-10 text-[0.625rem] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200 transition-colors duration-200 group-hover:bg-sky-100 group-hover:border-sky-300">
                  {link.badge}
                </span>
              )}

              {/* Subtle bottom accent dot that peeks on active or hovered link */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute left-1/2 -bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full bg-[#111111] transition-all duration-200",
                  isActive || isHovered
                    ? "opacity-75 scale-100"
                    : "opacity-0 scale-0"
                )}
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
 * Shared desktop Sign in / Get started action pair with shutter sweep on Sign in
 * and arrow glide + lift on Get started.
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
          "group relative overflow-hidden px-4 py-2 text-sm font-semibold tracking-[-0.01em] text-slate-800 hover:text-[#111111] border border-slate-200 hover:border-slate-300 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0",
          radiusClass
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-slate-100/80 transition-transform duration-200 ease-out group-hover:scale-y-100"
        />
        <span className="relative z-10">{signInLabel}</span>
      </Link>

      <Link
        href={getStartedHref}
        className={cn(
          "group relative overflow-hidden inline-flex items-center gap-1.5 px-5 py-2 text-sm font-bold tracking-[-0.01em] bg-[#111111] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md active:translate-y-0",
          radiusClass
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
        />
        <span className="relative z-10">{getStartedLabel}</span>
        <ArrowRight
          aria-hidden="true"
          className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
        />
      </Link>
    </div>
  );
}
