"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { AnimatedHamburgerButton } from "@/components/layout/animated-hamburger";
import {
  DesktopAuthActions,
  DesktopNavLinks,
} from "@/components/layout/animated-nav-items";
import { MobileNavDrawer, MobileNavLink } from "@/components/layout/mobile-nav-drawer";

const V2_NAV_LINKS: (MobileNavLink & { hasChevron?: boolean })[] = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions", hasChevron: true },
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
      <>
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

            {/* Centered Navigation Links with Animated Hover Pill */}
            <DesktopNavLinks
              items={V2_NAV_LINKS}
              pathname={pathname}
              layoutScope="v2-navbar"
            />

            {/* Right Action Pills */}
            <DesktopAuthActions
              signInLabel="Sign in"
              getStartedLabel="Get started"
              variant="rounded"
            />

            {/* Mobile Hamburger Toggle */}
            <AnimatedHamburgerButton
              isOpen={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              controlsId={drawerId}
              label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden"
            />
          </div>
        </header>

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
    </>
  );
}
