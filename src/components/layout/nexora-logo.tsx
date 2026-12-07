import React from "react";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";

export interface NexoraLogoMarkProps {
  /** Pixel box preset for the square brand icon. */
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const ICON_SIZE_CLASSES: Record<NonNullable<NexoraLogoMarkProps["size"]>, string> = {
  xs: "w-5 h-5",
  sm: "w-7 h-7",
  md: "w-8 h-8",
  lg: "w-10 h-10",
};

const LOGO_HEIGHT_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "h-6 w-auto",
  md: "h-8 w-auto",
  lg: "h-10 w-auto",
};

/**
 * Exact uploaded isometric "N" brand icon used everywhere an icon-only mark is needed.
 */
export function NexoraLogoGlyph({ className }: { className?: string }) {
  return (
    <img
      src={asset("/logo-icon.png")}
      alt=""
      aria-hidden="true"
      decoding="async"
      className={cn("object-contain", className)}
    />
  );
}

/**
 * Square brand icon holding the exact uploaded isometric "N" favicon artwork.
 */
export function NexoraLogoMark({ size = "md", className }: NexoraLogoMarkProps) {
  return (
    <img
      src={asset("/logo-icon.png")}
      alt="Nexora AI"
      decoding="async"
      className={cn(
        "inline-block shrink-0 object-contain select-none",
        ICON_SIZE_CLASSES[size],
        className
      )}
    />
  );
}

export interface NexoraBrandLogoProps {
  /** Use light container pill on dark backgrounds (e.g. root admin sidebar). */
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  /** Optional micro-label beside the brand logo, such as "Enterprise". */
  subtitle?: string;
  className?: string;
}

/**
 * Unified Nexora AI logo lockup using the exact uploaded logo asset across
 * navigation bars, mobile drawer, footer, auth screens, and dashboards.
 */
export function NexoraBrandLogo({
  variant = "light",
  size = "md",
  subtitle,
  className,
}: NexoraBrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "inline-flex items-center shrink-0",
          variant === "dark" && "rounded-lg bg-white px-2 py-1 shadow-2xs"
        )}
      >
        <img
          src={asset("/logo-full.png")}
          alt="nexora AI"
          decoding="async"
          className={cn(
            "block object-contain transition-transform duration-200 group-hover:scale-[1.02]",
            LOGO_HEIGHT_CLASSES[size]
          )}
        />
      </span>
      {subtitle && (
        <span
          className={cn(
            "text-[9px] font-bold uppercase tracking-[0.16em] px-2 py-0.5 rounded-md border",
            variant === "dark"
              ? "border-slate-700 bg-slate-800 text-slate-300"
              : "border-slate-200/90 bg-white text-slate-500"
          )}
        >
          {subtitle}
        </span>
      )}
    </span>
  );
}
