"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Key,
  Boxes,
  Zap,
  LineChart,
  HardDrive,
  CreditCard,
  BookOpen,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { createClient } from "@/utils/supabase/client";

interface DashboardSidebarProps {
  onCloseMobile?: () => void;
}

export function DashboardSidebar({ onCloseMobile }: DashboardSidebarProps) {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  useEffect(() => {
    async function loadRole() {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) return;
        const { data: adminRole } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", user.id)
          .eq("role", "admin")
          .maybeSingle();
        setIsAdmin(Boolean(adminRole));
      } catch {
        // Ignore safely
      }
    }
    loadRole();
  }, []);

  const navigation = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "API Keys", href: "/dashboard/api-keys", icon: Key },
    { name: "AI Models", href: "/dashboard/models", icon: Boxes },
    { name: "Token Usage", href: "/dashboard/tokens", icon: Zap },
    { name: "Analytics", href: "/dashboard/analytics", icon: LineChart },
    { name: "Cloud Storage", href: "/dashboard/storage", icon: HardDrive },
    { name: "Billing & Quotes", href: "/dashboard/billing", icon: CreditCard },
    { name: "Documentation", href: "/dashboard/docs", icon: BookOpen },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-100 h-full flex flex-col justify-between px-4 py-6 select-none font-sans">
      <div className="space-y-6 overflow-y-auto">
        {/* Clean Brand Header matching Headset reference */}
        <Link
          href="/"
          className="flex items-center gap-2.5 px-2 group"
          onClick={onCloseMobile}
        >
          <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" fill="none">
            <path
              d="M16 4A12 12 0 0 0 4 16h5.5A6.5 6.5 0 0 1 16 9.5V4Z"
              fill="#32C46C"
            />
            <path
              d="M4 16a12 12 0 0 0 12 12v-5.5A6.5 6.5 0 0 1 9.5 16H4Z"
              fill="#E35D3E"
            />
            <path
              d="M16 28a12 12 0 0 0 12-12h-5.5A6.5 6.5 0 0 1 16 22.5V28Z"
              fill="#F59E0B"
            />
            <circle cx="16" cy="16" r="3" fill="#111111" />
          </svg>
          <span className="text-lg font-extrabold tracking-[-0.02em] text-[#111111]">
            Nexora
          </span>
        </Link>

        {/* Main Navigation Group */}
        <div>
          <p className="px-3 mb-2.5 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-slate-400">
            Navigation
          </p>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onCloseMobile}
                  className={cn(
                    "flex items-center gap-3 rounded-full transition-all text-sm tracking-[-0.01em]",
                    isActive
                      ? "bg-[#E35D3E] text-white font-bold p-1.5 pr-4 shadow-[0_8px_20px_-6px_rgba(227,93,62,0.55)]"
                      : "text-slate-700 hover:text-[#111111] hover:bg-slate-50 font-semibold px-3 py-2"
                  )}
                >
                  {isActive ? (
                    <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                  <span className="truncate">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom Account Section matching Headset reference */}
      <div className="pt-4 border-t border-slate-100 space-y-1">
        <p className="px-3 mb-2 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-slate-400">
          Account
        </p>

        <Link
          href="/dashboard/settings"
          onClick={onCloseMobile}
          className={cn(
            "flex items-center gap-3 rounded-full transition-all text-sm tracking-[-0.01em]",
            pathname === "/dashboard/settings"
              ? "bg-[#E35D3E] text-white font-bold p-1.5 pr-4 shadow-[0_8px_20px_-6px_rgba(227,93,62,0.55)]"
              : "text-slate-700 hover:text-[#111111] hover:bg-slate-50 font-semibold px-3 py-2"
          )}
        >
          {pathname === "/dashboard/settings" ? (
            <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0">
              <Settings className="w-3.5 h-3.5" />
            </span>
          ) : (
            <Settings className="w-4 h-4 text-slate-400 shrink-0" />
          )}
          <span>Settings</span>
        </Link>

        {isAdmin && (
          <Link
            href="/admin"
            onClick={onCloseMobile}
            className="flex items-center gap-3 px-3 py-2 rounded-full text-sm font-semibold tracking-[-0.01em] text-slate-700 hover:text-[#111111] hover:bg-slate-50 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Admin Portal</span>
          </Link>
        )}

        <SignOutButton label="Log Out" />
      </div>
    </aside>
  );
}
