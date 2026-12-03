"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { cn } from "@/lib/utils";

export interface AnimatedHamburgerButtonProps {
  /** Whether the controlled navigation drawer is currently open. */
  isOpen: boolean;
  /** Toggle handler invoked when the button is clicked. */
  onClick: () => void;
  /** Accessible ID of the controlled navigation drawer. */
  controlsId: string;
  /** Focus the button automatically when mounted inside a modal dialog. */
  autoFocus?: boolean;
  /** Optional accessible label override. */
  label?: string;
  /** Optional additional utility classes for the button wrapper. */
  className?: string;
}

const BAR_TRANSITION = {
  type: "spring" as const,
  stiffness: 420,
  damping: 30,
  mass: 0.7,
};

/**
 * Tactile 3-bar hamburger button that morphs into an X on open and expands
 * its middle accent bar with a subtle shutter sheen on hover.
 */
export function AnimatedHamburgerButton({
  isOpen,
  onClick,
  controlsId,
  autoFocus = false,
  label,
  className,
}: AnimatedHamburgerButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <motion.button
        type="button"
        autoFocus={autoFocus}
        onClick={onClick}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.93 }}
        transition={{ type: "spring", stiffness: 460, damping: 28 }}
        aria-label={label ?? (isOpen ? "Close menu" : "Open menu")}
        aria-expanded={isOpen}
        aria-controls={controlsId}
        className={cn(
          "group relative w-10 h-10 rounded-xl border overflow-hidden flex items-center justify-center cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2",
          isOpen
            ? "border-[#111111] bg-[#111111] text-white shadow-sm"
            : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm text-[#111111]",
          className
        )}
      >
        {/* Subtle bottom-up shutter sheen on hover */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            scaleY: isHovered && !isOpen ? 1 : 0,
            opacity: isHovered && !isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{ originY: 1 }}
          className="pointer-events-none absolute inset-0 bg-slate-100"
        />

        {/* Morphing 3-bar -> X glyph */}
        <span
          aria-hidden="true"
          className="relative z-10 flex w-[18px] h-[14px] items-center justify-center"
        >
          {/* Top bar */}
          <motion.span
            initial={false}
            animate={
              isOpen
                ? { y: 0, rotate: 45, width: 18 }
                : { y: -5, rotate: 0, width: 18 }
            }
            transition={BAR_TRANSITION}
            className="absolute block h-[2px] rounded-full bg-current will-change-transform"
          />

          {/* Middle bar (staggered width expands flush on hover) */}
          <motion.span
            initial={false}
            animate={
              isOpen
                ? { opacity: 0, scaleX: 0, x: 0, width: 18 }
                : {
                    opacity: 1,
                    scaleX: 1,
                    x: isHovered ? 0 : 2.5,
                    width: isHovered ? 18 : 13,
                  }
            }
            transition={BAR_TRANSITION}
            className="absolute block h-[2px] rounded-full bg-current will-change-transform"
          />

          {/* Bottom bar */}
          <motion.span
            initial={false}
            animate={
              isOpen
                ? { y: 0, rotate: -45, width: 18 }
                : { y: 5, rotate: 0, width: 18 }
            }
            transition={BAR_TRANSITION}
            className="absolute block h-[2px] rounded-full bg-current will-change-transform"
          />
        </span>
      </motion.button>
    </MotionConfig>
  );
}
