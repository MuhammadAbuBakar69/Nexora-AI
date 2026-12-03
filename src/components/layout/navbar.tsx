"use client";

import React, { useId, useState, useEffect } from "react";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { MobileNavDrawer } from "@/components/layout/mobile-nav-drawer";
import { SITE_TEXT } from "@/content/site-text";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerId = useId();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = SITE_TEXT.navbar.links;

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 select-none font-sans">
      <div
        className={cn(
          "max-w-6xl mx-auto rounded-2xl border transition-all duration-200 px-4 sm:px-6 py-2 min-h-[3.75rem] flex items-center justify-between",
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-slate-200/90 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.12)]"
            : "bg-white/95 backdrop-blur-md border-slate-200/80 shadow-[0_6px_20px_-8px_rgba(15,23,42,0.08)]"
        )}
      >
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <img
            src={asset("/logo-full.png")}
            alt="Nexora AI"
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </Link>

        {/* Center: Clean Classic Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-sm font-semibold tracking-[-0.01em] transition-colors inline-flex items-center gap-1.5",
                  isActive
                    ? "bg-slate-100 text-[#111111] font-bold"
                    : "text-slate-700 hover:text-[#111111] hover:bg-slate-50"
                )}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-[0.625rem] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <Link
            href="/login"
            className="px-4 py-2 rounded-full text-sm font-semibold tracking-[-0.01em] text-slate-800 hover:text-[#111111] border border-slate-200 hover:border-slate-300 bg-white transition-colors"
          >
            {SITE_TEXT.navbar.signInLabel}
          </Link>
          <Link
            href="/signup"
            className="px-5 py-2 rounded-full text-sm font-bold tracking-[-0.01em] bg-[#111111] hover:bg-slate-800 text-white transition-colors shadow-xs"
          >
            {SITE_TEXT.navbar.getStartedLabel}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            aria-controls={drawerId}
            className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Full-Viewport Mobile Navigation Drawer */}
      <MobileNavDrawer
        id={drawerId}
        isOpen={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
        pathname={pathname}
        links={navLinks}
        brandHref="/"
        brandElement={
          <img
            src={asset("/logo-full.png")}
            alt="Nexora AI"
            className="h-7 w-auto object-contain"
          />
        }
      />
    </header>
  );
}
