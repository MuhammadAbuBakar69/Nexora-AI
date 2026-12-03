"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_TEXT } from "@/content/site-text";
import { AnimatedHamburgerButton } from "@/components/layout/animated-hamburger";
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
  pathname: string | null;
  links: MobileNavLink[];
  brandHref?: string;
  brandElement: React.ReactNode;
}

type ShutterPhase = "closed" | "open" | "closing";

const SHUTTER_BLADES = [0, 1, 2, 3, 4] as const;
const SHUTTER_EASE = [0.77, 0, 0.175, 1] as const;
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;
const CLOSE_ANIMATION_MS = 340;

/**
 * Full-viewport mobile hamburger drawer implemented with a modal `<dialog>`,
 * staggered vertical shutter curtain panels, masked link reveals, and
 * horizontal CSS scroll-snap gesture dismissal.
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
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousPathnameRef = useRef<string | null>(pathname);
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;

  const [shutterPhase, setShutterPhase] = useState<ShutterPhase>("closed");

    const clearTimers = useCallback(() => {
      if (closeTimerRef.current !== null) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      if (navTimerRef.current !== null) {
        clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }
    }, []);

    const closeImmediate = useCallback(() => {
      clearTimers();
      const drawer = drawerRef.current;
      hasOpenedSheetRef.current = false;
      closingRequestedRef.current = false;
      setShutterPhase("closed");
      if (drawer?.open) {
        drawer.close();
      }
      onOpenChangeRef.current(false);
  }, [clearTimers]);

    const closeDrawer = useCallback(() => {
      const drawer = drawerRef.current;
      if (!drawer?.open) {
        setShutterPhase("closed");
        onOpenChangeRef.current(false);
        return;
      }

      if (closingRequestedRef.current) return;
      closingRequestedRef.current = true;

      const reducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
      )?.matches;
      if (reducedMotion) {
        closeImmediate();
        return;
      }

    // Play reverse vertical shutter retraction before closing top-layer dialog.
    setShutterPhase("closing");
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      closeImmediate();
    }, CLOSE_ANIMATION_MS);
  }, [closeImmediate]);

  /**
   * Defer drawer closure briefly after link click so Next.js `<Link>`
   * initiates navigation cleanly before the top-layer `<dialog>` begins closing.
   */
  const handleLinkClick = useCallback(() => {
    if (navTimerRef.current !== null) {
      clearTimeout(navTimerRef.current);
    }
    navTimerRef.current = setTimeout(() => {
      closeDrawer();
    }, 60);
  }, [closeDrawer]);

    // Clear pending timers on unmount.
    useEffect(() => {
      return () => clearTimers();
    }, [clearTimers]);

          // Close drawer cleanly whenever route navigation finishes.
          useEffect(() => {
            if (previousPathnameRef.current !== pathname) {
              previousPathnameRef.current = pathname;
              if (drawerRef.current?.open) {
                closeImmediate();
              }
            }
        }, [pathname, closeImmediate]);

    // Set up scroll-driven backdrop sync, IntersectionObserver swipe dismissal, and desktop breakpoint close.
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
            clearTimers();
            hasOpenedSheetRef.current = false;
            closingRequestedRef.current = false;
            setShutterPhase("closed");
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
        }, [clearTimers, closeDrawer, closeImmediate]);

    // Synchronize open/close transitions driven by the navbar hamburger button.
    useEffect(() => {
      const drawer = drawerRef.current;
      const scroller = scrollerRef.current;
      if (!drawer || !scroller) return undefined;

      let rafId = 0;

      if (isOpen) {
        clearTimers();
        closingRequestedRef.current = false;

        if (!drawer.open) {
          hasOpenedSheetRef.current = false;
          setShutterPhase("closed");
          drawer.showModal();
          // Snap the sheet viewport to 0 immediately so vertical shutter blades drop in-place.
          scroller.scrollTo({ left: 0, behavior: "instant" });
          if (!CSS.supports("animation-timeline: scroll()")) {
            drawer.style.setProperty("--drawer-backdrop", "1");
          }
          rafId = requestAnimationFrame(() => {
            setShutterPhase("open");
          });
        } else {
          setShutterPhase("open");
        }
      } else if (drawer.open) {
        closeDrawer();
      }

      return () => {
        cancelAnimationFrame(rafId);
      };
  }, [isOpen, clearTimers, closeDrawer]);

  const isShutterOpen = shutterPhase === "open";
  const footerDelay = isShutterOpen ? 0.14 + links.length * 0.045 : 0;

  return (
    <MotionConfig reducedMotion="user">
      <dialog
        ref={drawerRef}
        id={id}
        aria-label="Mobile navigation menu"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
        className={cn(
          "NexoraDrawer md:hidden font-sans",
          shutterPhase === "closing" && "is-closing"
        )}
      >
        <div ref={scrollerRef} className="NexoraDrawer-scroller">
          <nav
            ref={sheetRef}
            aria-label="Mobile navigation"
            className="NexoraDrawer-sheet"
          >
            {/* 5-Blade Vertical Shutter Curtain */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 grid grid-cols-5"
            >
                    {SHUTTER_BLADES.map((bladeIndex) => {
                      const openDelay = bladeIndex * 0.04;
                      const closeDelay = (SHUTTER_BLADES.length - 1 - bladeIndex) * 0.032;

                      return (
                        <motion.div
                          key={bladeIndex}
                          initial={false}
                          animate={{ scaleY: isShutterOpen ? 1 : 0 }}
                          transition={{
                            duration: isShutterOpen ? 0.38 : 0.26,
                            delay: isShutterOpen ? openDelay : closeDelay,
                            ease: SHUTTER_EASE,
                          }}
                          style={{ originY: 0 }}
                          className="relative h-full bg-white border-r border-slate-100/90 last:border-r-0 will-change-transform"
                        >
                          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-slate-900/10" />
                        </motion.div>
                      );
                    })}
              </div>

              {/* Sheet Top Bar */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isShutterOpen ? 1 : 0,
                  y: isShutterOpen ? 0 : -10,
                }}
                transition={{
                  duration: isShutterOpen ? 0.26 : 0.16,
                  delay: isShutterOpen ? 0.08 : 0,
                  ease: REVEAL_EASE,
                }}
                className="relative z-10 flex items-center justify-between px-5 py-4 border-b border-slate-100"
              >
                <Link
                  href={brandHref}
                  onClick={handleLinkClick}
                  className="flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {brandElement}
                </Link>
                <AnimatedHamburgerButton
                  isOpen={isShutterOpen}
                  onClick={closeDrawer}
                  controlsId={id}
                  autoFocus
                  label="Close menu"
                  className="rounded-full"
                />
              </motion.div>

                      {/* Primary Mobile Navigation Links */ }
                      <div className="relative z-10 px-5 py-6 flex flex-col justify-between overflow-y-auto">
                        <div>
                          <motion.p
                            initial={false}
                            animate={{ opacity: isShutterOpen ? 1 : 0 }}
                            transition={{ duration: 0.2, delay: isShutterOpen ? 0.11 : 0 }}
                            className="px-3 mb-3 text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-slate-400"
                          >
                            Navigation
                          </motion.p>
                          <ul className="space-y-1.5">
                            {links.map((link, index) => {
                              const isActive = pathname === link.href;
                              const itemDelay = isShutterOpen
                                ? 0.13 + index * 0.045
                                : (links.length - 1 - index) * 0.02;

                          return (
                          <li key={link.label} className="overflow-hidden rounded-2xl">
                            <motion.div
                              initial={false}
                              animate={{
                                y: isShutterOpen ? "0%" : "-100%",
                                opacity: isShutterOpen ? 1 : 0,
                              }}
                              transition={{
                                duration: isShutterOpen ? 0.34 : 0.18,
                                delay: itemDelay,
                                ease: REVEAL_EASE,
                              }}
                              className="will-change-transform"
                            >
                              <Link
                                href={link.href}
                                onClick={handleLinkClick}
                                className={cn(
                                  "group relative isolate overflow-hidden flex items-center justify-between px-4 py-3.5 rounded-2xl text-lg font-bold tracking-[-0.015em] transition-colors duration-200",
                                  isActive
                                    ? "bg-slate-100 text-[#0F172A]"
                                    : "text-slate-800 hover:text-[#0F172A]"
                                )}
                              >
                                {/* Horizontal shutter hover sweep */}
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 z-0 origin-left scale-x-0 bg-slate-100/90 transition-transform duration-300 ease-out group-hover:scale-x-100"
                                />

                                  {/* Left accent marker on hover/active */}
                                  <span
                                    aria-hidden="true"
                                    className={cn(
                                      "pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 z-10 h-5 w-1 rounded-full bg-[#111111] transition-all duration-200",
                                      isActive
                                        ? "opacity-100 scale-y-100"
                                        : "opacity-0 scale-y-0 group-hover:opacity-100 group-hover:scale-y-100"
                                    )}
                                  />

                                  <span className="relative z-10 inline-flex items-center gap-2.5 pl-2 transition-transform duration-200 ease-out group-hover:translate-x-1">
                                    <span>{link.label}</span>
                                    {link.badge && (
                                      <span className="text-[0.625rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 transition-colors group-hover:bg-sky-100">
                                        {link.badge}
                                      </span>
                                    )}
                                  </span>

                                  <ArrowRight
                                    aria-hidden="true"
                                    className="relative z-10 w-4 h-4 text-slate-400 transition-all duration-200 ease-out group-hover:translate-x-1 group-hover:text-[#0F172A]"
                                  />
                              </Link>
                            </motion.div>
                      </li>
                  );
                  })}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{
                    y: isShutterOpen ? 0 : 18,
                    opacity: isShutterOpen ? 1 : 0,
                  }}
                  transition={{
                    duration: isShutterOpen ? 0.3 : 0.16,
                    delay: footerDelay,
                    ease: REVEAL_EASE,
                  }}
                >
                  <Link
                    href="/dashboard"
                    onClick={handleLinkClick}
                    className="group relative isolate overflow-hidden flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#FAFBFF] border border-slate-200/80 text-base font-bold text-[#0F172A] hover:border-slate-300 hover:shadow-sm transition-all duration-200"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 origin-left scale-x-0 bg-slate-100/70 transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                    <span className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5">
                      {SITE_TEXT.navbar.consoleLabel}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="relative z-10 w-4 h-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#0F172A]"
                    />
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* Sheet Action Footer */}
            <motion.div
              initial = { false}
  animate = {{
    opacity: isShutterOpen ? 1 : 0,
      y: isShutterOpen ? 0 : 16,
              }
}
transition = {{
  duration: isShutterOpen ? 0.28 : 0.16,
    delay: footerDelay,
      ease: REVEAL_EASE,
              }}
className = "relative z-10 p-5 border-t border-slate-100 bg-[#FAFBFF] grid grid-cols-2 gap-3"
  >
              <Link
                href="/login"
                onClick={handleLinkClick}
                className="group relative isolate overflow-hidden text-center py-3 rounded-full border border-slate-200 bg-white text-sm font-bold text-[#0F172A] hover:border-slate-300 transition-all duration-200 active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 origin-bottom scale-y-0 bg-slate-100/80 transition-transform duration-200 ease-out group-hover:scale-y-100"
                />
                <span className="relative z-10">{SITE_TEXT.navbar.signInLabel}</span>
              </Link>
              <Link
                href="/signup"
                onClick={handleLinkClick}
                className="group relative isolate overflow-hidden inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#111111] hover:bg-slate-800 text-white text-sm font-bold shadow-sm transition-all duration-200 active:scale-[0.98]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
                />
                <span className="relative z-10">
                  {SITE_TEXT.navbar.getStartedLabel}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div >
          </nav >
        </div >
      </dialog >
    </MotionConfig >
  );
}
