"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { MobileNavDrawer, MobileNavLink } from "@/components/layout/mobile-nav-drawer";

const V2_NAV_LINKS: MobileNavLink[] = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Gateway", href: "/developers", badge: "NEW" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insights", href: "/resources" },
];

export function V2Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerId = useId();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 select-none font-sans">
      <div
        className={cn(
          "max-w-6xl mx-auto px-4 sm:px-6 py-2 min-h-16 flex items-center justify-between transition-shadow",
          isScrolled ? "shadow-2xs" : ""
        )}
      >
        {/* Brand Logo Mark + Name matching reference */}
        <Link href="/v2" className="flex items-center gap-2.5 shrink-0">
          <div className="w-7 h-7 rounded-lg bg-[#111111] flex items-center justify-center text-white">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <circle cx="8" cy="8" r="2.6" />
              <circle cx="16" cy="8" r="2.6" />
              <circle cx="8" cy="16" r="2.6" />
              <circle cx="16" cy="16" r="2.6" />
            </svg>
          </div>
          <span className="text-base font-extrabold tracking-tight text-[#111111]">
            Nexora AI
          </span>
        </Link>

        {/* Centered Navigation Links matching classic bold minimal styling */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold tracking-[-0.01em] text-slate-700">
          <Link href="/platform" className="hover:text-[#111111] transition-colors">
            Platform
          </Link>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1 hover:text-[#111111] transition-colors"
          >
            <span>Solutions</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </Link>
          <Link
            href="/developers"
            className="inline-flex items-center gap-1.5 hover:text-[#111111] transition-colors"
          >
            <span>Gateway</span>
            <span className="text-[0.625rem] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
              NEW
            </span>
          </Link>
          <Link href="/pricing" className="hover:text-[#111111] transition-colors">
            Pricing
          </Link>
          <Link href="/resources" className="hover:text-[#111111] transition-colors">
            Insights
          </Link>
        </nav>

        {/* Right Action Pills */}
        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/login"
            className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold tracking-[-0.01em] text-slate-800 transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 rounded-lg bg-[#111111] hover:bg-slate-800 text-white text-sm font-bold tracking-[-0.01em] transition-colors"
          >
            Get started
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          aria-controls={drawerId}
          className="md:hidden w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <MobileNavDrawer
        id={drawerId}
        isOpen={mobileOpen}
        onOpenChange={setMobileOpen}
        pathname={pathname}
        links={V2_NAV_LINKS}
        brandHref="/v2"
        brandElement={
          <span className="inline-flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#111111] flex items-center justify-center text-white">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <circle cx="8" cy="8" r="2.6" />
                <circle cx="16" cy="8" r="2.6" />
                <circle cx="8" cy="16" r="2.6" />
                <circle cx="16" cy="16" r="2.6" />
              </svg>
            </span>
            <span className="text-base font-extrabold tracking-tight text-[#111111]">
              Nexora AI
            </span>
          </span>
        }
      />
    </header>
  );
}
