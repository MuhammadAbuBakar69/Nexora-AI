"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { useDashboard } from "@/lib/dashboard-context";
import { createClient } from "@/utils/supabase/client";

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
  onOpenMobileMenu?: () => void;
  actionButton?: React.ReactNode;
}

export function AdminHeader({
  title,
  subtitle,
  onOpenMobileMenu,
  actionButton,
}: AdminHeaderProps) {
  const { openMobileSidebar } = useDashboard();
  const [adminName, setAdminName] = useState("Root Operator");
  const [initials, setInitials] = useState("AD");
  const [showMeshPopover, setShowMeshPopover] = useState(false);

  const handleOpen = onOpenMobileMenu || openMobileSidebar;

  useEffect(() => {
    async function loadOperator() {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) return;
        const prefix = user.email ? user.email.split("@")[0] : "Admin";
        setAdminName(prefix);
        setInitials(prefix.slice(0, 2).toUpperCase());
      } catch {
        // Safe defaults
      }
    }
    loadOperator();
  }, []);

  return (
        <header className="px-4 sm:px-6 lg:px-8 pt-4 pb-3 shrink-0 font-sans select-none space-y-5 relative z-20">
          {/* Top Utility Row matching Customer Console */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleOpen}
                className="lg:hidden w-9 h-9 rounded-full bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center text-slate-700 hover:text-slate-900 cursor-pointer"
                aria-label="Open Admin Menu"
              >
                <Menu className="w-4 h-4" />
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowMeshPopover((v) => !v)}
                  className="hidden lg:flex w-9 h-9 rounded-full bg-white border border-slate-200/80 shadow-2xs items-center justify-center text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  title="Cluster Mesh Health"
                  aria-label="Cluster Mesh Health"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </button>

                {showMeshPopover && (
                  <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200/80 shadow-lg p-4 z-50 space-y-2 text-xs">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span className="font-semibold text-slate-900">
                        Global Mesh Status
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        99.99% SLA
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      US-West &amp; EU-West Anycast clusters operational with strict audit enforcement active.
                    </p>
                  </div>
                )}
              </div>

              <div className="hidden md:flex items-center gap-2 rounded-full bg-white border border-slate-200/80 shadow-2xs px-3 py-1.5 text-[11px] font-medium text-slate-600">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Audit Enforcement Active</span>
              </div>
            </div>

            {/* Right Operator Cluster */}
            <div className="flex items-center gap-3">
              <Link
                href="/admin/audit-logs"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-3 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100/70 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span>Root Console</span>
              </Link>

              <Link href="/admin/settings" className="flex items-center gap-2.5 group">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E35D3E] to-[#F59E0B] text-white text-xs font-bold flex items-center justify-center shadow-xs shrink-0">
                  {initials}
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <p className="text-xs font-semibold text-slate-900 group-hover:text-[#E35D3E] transition-colors">
                    {adminName}
                  </p>
                  <p className="text-[11px] text-slate-400">Superadmin</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Main Title Row */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.025em] text-[#111111] leading-tight">
                {title}
              </h1>
              {subtitle && (
                  <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
                    {subtitle}
                  </p>
          )}
                </div>

              <div className="flex items-center gap-2.5">{actionButton}</div>
            </div>
        </header>
        );
}
