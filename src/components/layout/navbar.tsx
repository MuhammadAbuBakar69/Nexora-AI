"use client";

import React, { useId, useState, useEffect } from "react";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatedHamburgerButton } from "@/components/layout/animated-hamburger";
import {
  DesktopAuthActions,
  DesktopNavLinks,
} from "@/components/layout/animated-nav-items";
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
    <>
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
                <Link
                  href="/"
                  className="flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <img
                    src={asset("/logo-full.png")}
                    alt="Nexora AI"
                    className="h-7 sm:h-8 w-auto object-contain"
                  />
                </Link>

                {/* Center: Clean Classic Navigation Links with Animated Shutter Hover */}
                <DesktopNavLinks
                  items={navLinks}
                  pathname={pathname}
                  layoutScope="primary-navbar"
                />

              {/* Right: Actions */}
              <DesktopAuthActions
                signInLabel={SITE_TEXT.navbar.signInLabel}
                getStartedLabel={SITE_TEXT.navbar.getStartedLabel}
                variant="pill"
              />

                {/* Mobile Controls */}
                <div className="flex md:hidden items-center">
                  <AnimatedHamburgerButton
                    isOpen={mobileMenuOpen}
                    onClick={() => setMobileMenuOpen((open) => !open)}
                    controlsId={drawerId}
                    label={mobileMenuOpen ? "Close menu" : "Open menu"}
                  />
                </div>
              </div>
          </header>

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
      </>
      );
}
