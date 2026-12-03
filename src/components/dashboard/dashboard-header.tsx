"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Plus, Search, Sparkles, SlidersHorizontal } from "lucide-react";
import { useDashboard } from "@/lib/dashboard-context";
import { createClient } from "@/utils/supabase/client";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  onOpenMobileMenu?: () => void;
  actionButton?: React.ReactNode;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
}

export function DashboardHeader({
  title,
  subtitle = "Dashboard Overview",
  onOpenMobileMenu,
  actionButton,
  searchValue,
  onSearchChange,
}: DashboardHeaderProps) {
  const { openMobileSidebar } = useDashboard();
  const [userName, setUserName] = useState("Customer Workspace");
  const [roleLabel, setRoleLabel] = useState("Nexora Client");
  const [initials, setInitials] = useState("NX");
  const [localSearch, setLocalSearch] = useState("");
  const [showGatewayMenu, setShowGatewayMenu] = useState(false);

  const handleOpenMobile = onOpenMobileMenu || openMobileSidebar;
  const query = searchValue !== undefined ? searchValue : localSearch;

  useEffect(() => {
    async function loadHeaderProfile() {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) return;

        const emailPrefix = user.email ? user.email.split("@")[0] : "Client";
        setUserName(emailPrefix);
        setInitials(emailPrefix.slice(0, 2).toUpperCase());

        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, organization_id")
          .eq("id", user.id)
          .maybeSingle();

        if (profile?.full_name) {
          setUserName(profile.full_name);
          const parts = profile.full_name.trim().split(/\s+/);
          setInitials(
            parts
              .map((p: string) => p[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()
          );
        }

        if (profile?.organization_id) {
          const { data: org } = await supabase
            .from("organizations")
            .select("name, plan")
            .eq("id", profile.organization_id)
            .maybeSingle();
          if (org?.plan) {
            setRoleLabel(
              `${org.plan.charAt(0).toUpperCase() + org.plan.slice(1)} Tier`
            );
          } else if (org?.name) {
            setRoleLabel(org.name);
          }
        }
      } catch {
        // Keep safe defaults
      }
    }
    loadHeaderProfile();
  }, []);

  return (
    <header className="px-4 sm:px-6 lg:px-8 pt-4 pb-3 shrink-0 font-sans select-none space-y-5 relative z-20">
      {/* Top Utility Row matching Headset reference */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleOpenMobile}
            className="lg:hidden w-9 h-9 rounded-full bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center text-slate-700 hover:text-slate-900 cursor-pointer"
            aria-label="Open sidebar"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowGatewayMenu((v) => !v)}
              className="hidden lg:flex w-9 h-9 rounded-full bg-white border border-slate-200/80 shadow-2xs items-center justify-center text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              title="Gateway Mesh Status"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>

            {showGatewayMenu && (
              <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200/80 shadow-lg p-4 z-50 space-y-2 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="font-semibold text-slate-900">
                    Anycast Edge Status
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    99.99% SLA
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  All 32 edge points of presence active with Zero-Data Retention enforced.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right User + Search Cluster */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/dashboard/api-keys"
            className="w-9 h-9 rounded-full bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
            title="Create API Key"
            aria-label="Create API Key"
          >
            <Plus className="w-4 h-4" />
          </Link>

          <Link
            href="/dashboard/settings"
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E35D3E] to-[#F59E0B] text-white text-xs font-bold flex items-center justify-center shadow-xs shrink-0">
              {initials}
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-xs font-semibold text-slate-900 group-hover:text-[#E35D3E] transition-colors">
                {userName}
              </p>
              <p className="text-[11px] text-slate-400">{roleLabel}</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2 rounded-full bg-white border border-slate-200/75 px-3.5 py-2 shadow-2xs w-44 focus-within:border-slate-300">
            <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const v = e.target.value;
                setLocalSearch(v);
                onSearchChange?.(v);
              }}
              placeholder="Search..."
              className="w-full bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Main Title Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.025em] text-[#111111] leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/dashboard/docs"
            className="w-9 h-9 rounded-full bg-white border border-slate-200/80 shadow-2xs flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
            title="Gateway Documentation"
            aria-label="Gateway Documentation"
          >
            <Sparkles className="w-4 h-4" />
          </Link>

          {actionButton ?? (
            <Link
              href="/dashboard/api-keys"
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200/80 shadow-2xs px-4 py-2 text-xs font-semibold text-slate-900 transition-colors"
            >
              <span>Add New →</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
