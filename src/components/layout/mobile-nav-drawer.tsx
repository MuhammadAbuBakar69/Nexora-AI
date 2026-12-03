"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_TEXT } from "@/content/site-text";
import "./mobile-nav-drawer.css";

export interface MobileNavLink {
  label: string;
  href: string;
  badge?: string;
}

interface MobileNavDrawerProps {
  id: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  pathname: string;
  links: MobileNavLink[];
  brandHref?: string;
  brandElement: React.ReactNode;
}

/**
 * Full-viewport mobile hamburger drawer implemented with a modal `<dialog>`,
 * horizontal CSS scroll-snap gesture dismissal, and IntersectionObserver state sync.
 */
export function MobileNavDrawer({
  id,
  isOpen,
  onOpenChange,
  pathname,
  links,
  brandHref = "/",
  brandElement,
}: MobileNavDrawerProps) {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const hasOpenedSheetRef = useRef(false);
  const closingRequestedRef = useRef(false);
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;

  const closeImmediate = useCallback(() => {
    const drawer = drawerRef.current;
    hasOpenedSheetRef.current = false;
    closingRequestedRef.current = false;
    if (drawer?.open) {
      drawer.close();
    }
    onOpenChangeRef.current(false);
  }, []);

  const closeDrawer = useCallback(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer?.open) {
      onOpenChangeRef.current(false);
      return;
    }
    closingRequestedRef.current = true;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (reducedMotion || !scroller || scroller.scrollWidth <= scroller.clientWidth) {
      closeImmediate();
      return;
    }

    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }, [closeImmediate]);

  // Set up scroll-driven fallback, IntersectionObserver state sync, and desktop breakpoint close.
  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return undefined;

    const supportsScrollTimeline = CSS.supports("animation-timeline: scroll()");
    const onScroll = () => {
      const sheetWidth = sheet.offsetWidth || 1;
      const ratio = Math.min(1, Math.max(0, 1 - scroller.scrollLeft / sheetWidth));
      drawer.style.setProperty("--drawer-backdrop", String(ratio));
    };
    if (!supportsScrollTimeline) {
      scroller.addEventListener("scroll", onScroll, { passive: true });
    }

    const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry || !drawer.open) return;

        if (entry.intersectionRatio >= 0.9) {
          hasOpenedSheetRef.current = true;
          closingRequestedRef.current = false;
        } else if (
          entry.intersectionRatio < visibleThreshold &&
          (hasOpenedSheetRef.current || closingRequestedRef.current)
        ) {
          closeImmediate();
        }
      },
      { root: drawer, threshold: [visibleThreshold, 0.95] }
    );
    observer.observe(sheet);

    const desktopMq = window.matchMedia("(min-width: 768px)");
    const onBreakpointChange = (e: MediaQueryListEvent) => {
      if (e.matches && drawer.open) {
        closeImmediate();
      }
    };
    desktopMq.addEventListener("change", onBreakpointChange);

    const onCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    };
    const onNativeClose = () => {
      hasOpenedSheetRef.current = false;
      closingRequestedRef.current = false;
      onOpenChangeRef.current(false);
    };

    drawer.addEventListener("cancel", onCancel);
    drawer.addEventListener("close", onNativeClose);

    return () => {
      if (!supportsScrollTimeline) {
        scroller.removeEventListener("scroll", onScroll);
      }
      observer.disconnect();
      desktopMq.removeEventListener("change", onBreakpointChange);
      drawer.removeEventListener("cancel", onCancel);
      drawer.removeEventListener("close", onNativeClose);
    };
  }, [closeDrawer, closeImmediate]);

  // Synchronize open/close state transitions from React trigger button.
  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return undefined;

    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;

    if (isOpen) {
      if (!drawer.open) {
        hasOpenedSheetRef.current = false;
        closingRequestedRef.current = false;
        drawer.showModal();

        const supportsInitialTarget = CSS.supports(
          "scroll-initial-target",
          "nearest"
        );
        const reducedMotion = window.matchMedia?.(
          "(prefers-reduced-motion: reduce)"
        )?.matches;

        if (!supportsInitialTarget && !reducedMotion) {
          scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
          raf1 = requestAnimationFrame(() => {
            raf2 = requestAnimationFrame(() => {
              if (!cancelled && drawer.open) {
                scroller.scrollTo({ left: 0, behavior: "auto" });
              }
            });
          });
        } else {
          scroller.scrollTo({ left: 0, behavior: reducedMotion ? "instant" : "auto" });
        }
      }
    } else if (drawer.open) {
      closeDrawer();
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isOpen, closeDrawer]);

  return (
    <dialog
      ref={drawerRef}
      id={id}
      aria-label="Mobile navigation menu"
      onClick={(e) => {
        if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
          closeDrawer();
        }
      }}
      className="NexoraDrawer md:hidden font-sans"
    >
      <div ref={scrollerRef} className="NexoraDrawer-scroller">
        <nav
          ref={sheetRef}
          aria-label="Mobile navigation"
          className="NexoraDrawer-sheet"
        >
          {/* Sheet Top Bar */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <Link
              href={brandHref}
              onClick={closeImmediate}
              className="flex items-center shrink-0"
            >
              {brandElement}
            </Link>
            <button
              type="button"
              autoFocus
              aria-label="Close menu"
              onClick={closeDrawer}
              className="w-10 h-10 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Primary Mobile Navigation Links */}
          <div className="px-5 py-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <p className="px-3 mb-3 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-slate-400">
                Navigation
              </p>
              <ul className="space-y-1.5">
                {links.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={closeImmediate}
                        className={cn(
                          "flex items-center justify-between px-4 py-3.5 rounded-2xl text-lg font-bold tracking-[-0.015em] transition-colors",
                          isActive
                            ? "bg-slate-100 text-[#0F172A]"
                            : "text-slate-800 hover:bg-slate-50 hover:text-[#0F172A]"
                        )}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span>{link.label}</span>
                          {link.badge && (
                            <span className="text-[0.625rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                              {link.badge}
                            </span>
                          )}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Link
                href="/dashboard"
                onClick={closeImmediate}
                className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#FAFBFF] border border-slate-200/80 text-base font-bold text-[#0F172A] hover:border-slate-300 transition-colors"
              >
                <span>{SITE_TEXT.navbar.consoleLabel}</span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
              </Link>
            </div>
          </div>

          {/* Sheet Action Footer */}
          <div className="p-5 border-t border-slate-100 bg-[#FAFBFF] grid grid-cols-2 gap-3">
            <Link
              href="/login"
              onClick={closeImmediate}
              className="text-center py-3 rounded-full border border-slate-200 bg-white text-sm font-bold text-[#0F172A] hover:bg-slate-50 transition-colors"
            >
              {SITE_TEXT.navbar.signInLabel}
            </Link>
            <Link
              href="/signup"
              onClick={closeImmediate}
              className="text-center py-3 rounded-full bg-[#111111] hover:bg-slate-800 text-white text-sm font-bold shadow-xs transition-colors"
            >
              {SITE_TEXT.navbar.getStartedLabel}
            </Link>
          </div>
        </nav>
      </div>
    </dialog>
  );
}
