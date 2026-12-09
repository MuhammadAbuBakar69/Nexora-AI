"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: {
    value: string;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  variant?: "default" | "violet" | "subtle";
  className?: string;
}

export function StatCard({
  title,
  value,
  subtitle,
  change,
  icon,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white border border-slate-100 p-5 font-sans shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all hover:border-slate-200/90",
        className
      )}
    >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">
              {title}
            </span>
            {icon && (
          <div className="w-9 h-9 rounded-full bg-[#F7F7F8] border border-slate-100 flex items-center justify-center text-slate-700 shrink-0">
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-2.5">
        <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] tabular-nums">
          {value}
        </div>
        {change && (
          <span
            className={cn(
              "inline-flex items-center rounded-full text-[11px] font-semibold px-2 py-0.5 border",
              change.isPositive
                ? "text-emerald-700 bg-emerald-50 border-emerald-200"
                : "text-rose-700 bg-rose-50 border-rose-200"
            )}
          >
            {change.isPositive ? (
              <ArrowUpRight className="w-3 h-3 mr-0.5" />
            ) : (
              <ArrowDownRight className="w-3 h-3 mr-0.5" />
            )}
            {change.value}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-xs text-slate-400 mt-1.5 leading-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
}
