import React from "react";
import { cn } from "@/lib/utils";

export interface NexoraLogoMarkProps {
  /** Pixel box preset for the square rounded brand badge. */
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<NexoraLogoMarkProps["size"]>, string> = {
  xs: "w-5 h-5 rounded-md",
  sm: "w-7 h-7 rounded-lg",
  md: "w-8 h-8 rounded-xl",
  lg: "w-10 h-10 rounded-xl",
};

/**
 * Pure geometric Nexora "N" + orbital node mark shared across the marketing
 * site, auth screens, dashboards, and browser favicon.
 */
export function NexoraLogoGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("w-4 h-4", className)}
    >
      {/* Clean architectural N monogram */}
      <path
        d="M6.25 18V6L17.75 18V6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.75" cy="6" r="1.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Cobalt-blue rounded brand tile holding the Nexora geometric emblem.
 */
export function NexoraLogoMark({ size = "md", className }: NexoraLogoMarkProps) {
  const iconSizeClass =
    size === "xs"
      ? "w-3 h-3"
      : size === "sm"
        ? "w-4 h-4"
        : size === "lg"
          ? "w-5 h-5"
          : "w-[18px] h-[18px]";

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center shrink-0 bg-gradient-to-br from-[#4F7BFF] to-[#2557F5] text-white shadow-[0_6px_14px_-4px_rgba(37,87,245,0.48),inset_0_1px_0_rgba(255,255,255,0.28)]",
        SIZE_CLASSES[size],
        className
      )}
    >
      <NexoraLogoGlyph className={iconSizeClass} />
    </span>
  );
}

export interface NexoraBrandLogoProps {
  /** Use light text on dark backgrounds (e.g. root admin sidebar). */
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  /** Optional micro-label below the brand name, such as "Enterprise". */
  subtitle?: string;
  className?: string;
}

/**
 * Unified Nexora AI brand lockup used consistently across navigation bars,
 * mobile drawer, footer, auth screens, and customer/admin dashboards.
 */
export function NexoraBrandLogo({
  variant = "light",
  size = "md",
  subtitle,
  className,
}: NexoraBrandLogoProps) {
  const titleColor = variant === "dark" ? "text-white" : "text-[#0F172A]";
  const accentColor = variant === "dark" ? "text-sky-400" : "text-[#2557F5]";
  const subColor = variant === "dark" ? "text-slate-400" : "text-slate-400";
  const textSize =
    size === "sm"
      ? "text-[15px]"
      : size === "lg"
        ? "text-lg"
        : "text-[16px]";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <NexoraLogoMark
        size={size}
        className="transition-transform duration-200 group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-extrabold tracking-[-0.03em] inline-flex items-baseline gap-1",
            textSize,
            titleColor
          )}
        >
          <span>Nexora</span>
          <span className={cn("font-extrabold", accentColor)}>AI</span>
        </span>
        {subtitle && (
          <span
            className={cn(
              "text-[9px] font-bold uppercase tracking-[0.16em] mt-0.5",
              subColor
            )}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
