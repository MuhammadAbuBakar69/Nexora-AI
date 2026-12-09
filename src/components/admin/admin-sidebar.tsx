"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Coins,
  CreditCard,
  FileText,
  HardDrive,
  Key,
  LayoutDashboard,
  LineChart,
  Server,
  Settings,
  Users2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NexoraBrandLogo } from "@/components/layout/nexora-logo";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { createClient } from "@/utils/supabase/client";

interface AdminSidebarProps {
  onCloseMobile?: () => void;
}

export function AdminSidebar({ onCloseMobile }: AdminSidebarProps) {
  const pathname = usePathname();
  const [adminEmail, setAdminEmail] = useState<string>("admin@nexora.cloud");

  useEffect(() => {
    async function loadAdminUser() {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user?.email) {
          setAdminEmail(user.email);
        }
      } catch {
        // Safe fallback
      }
    }
    loadAdminUser();
  }, []);

  const navigation = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Customers", href: "/admin/customers", icon: Users2 },
    { name: "Token Allocation", href: "/admin/tokens", icon: Coins },
    { name: "API Management", href: "/admin/api-keys", icon: Key },
    { name: "Usage Analytics", href: "/admin/analytics", icon: LineChart },
    { name: "AI Providers", href: "/admin/providers", icon: Server },
    { name: "Cloud Storage", href: "/admin/storage", icon: HardDrive },
    { name: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
    { name: "Audit Logs", href: "/admin/audit-logs", icon: FileText },
  ];

  return (
            <aside className="w-64 bg-white border-r border-slate-100 h-full flex flex-col justify-between px-4 py-6 select-none font-sans">
              <div className="space-y-6 overflow-y-auto pr-0.5">
                {/* Unified Brand Header */}
                <div className="flex items-center justify-between px-2">
                  <Link
                    href="/admin"
                    aria-label="Nexora AI Admin Home"
                    className="flex items-center group"
                    onClick={onCloseMobile}
                  >
                    <NexoraBrandLogo size="md" />
                  </Link>
                    <span className="rounded-full bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-700">
                      Admin
                    </span>
                </div>

                  {/* Navigation Links */}
                  <div>
                    <p className="px-3 mb-2.5 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-slate-400">
                      Platform Control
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

                  {/* Bottom Workspace & Account Controls */}
                  <div className="pt-4 border-t border-slate-100 space-y-1">
                    <p className="px-3 mb-2 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-slate-400">
                      Workspace
                    </p>

                    <Link
                      href="/admin/settings"
                      onClick={onCloseMobile}
                      className={cn(
                        "flex items-center gap-3 rounded-full transition-all text-sm tracking-[-0.01em]",
                        pathname === "/admin/settings"
                          ? "bg-[#E35D3E] text-white font-bold p-1.5 pr-4 shadow-[0_8px_20px_-6px_rgba(227,93,62,0.55)]"
                          : "text-slate-700 hover:text-[#111111] hover:bg-slate-50 font-semibold px-3 py-2"
                      )}
                    >
                      {pathname === "/admin/settings" ? (
                        <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0">
                          <Settings className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <Settings className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span>Admin Settings</span>
                    </Link>

                    <Link
                      href="/dashboard"
                      onClick={onCloseMobile}
                      className="flex items-center gap-3 px-3 py-2 rounded-full text-sm font-semibold tracking-[-0.01em] text-slate-700 hover:text-[#111111] hover:bg-slate-50 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>Customer Portal</span>
                    </Link>

                      <SignOutButton label="Log Out" />

                      <div className="px-3 pt-2 mt-1 border-t border-slate-100">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Operator
                        </p>
                        <p className="text-xs font-medium text-slate-600 truncate mt-0.5">
                          {adminEmail}
                        </p>
                      </div>
                    </div>
                  </aside>
                  );
}
