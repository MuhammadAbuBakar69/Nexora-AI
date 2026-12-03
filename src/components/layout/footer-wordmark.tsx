"use client";

import React from "react";
import { motion, MotionConfig } from "framer-motion";

interface WireTubeProps {
  d: string;
}

/**
 * Draws a uniform 56px white geometric tube bordered by a crisp 2.25px #0F172A outline,
 * creating interlocking tangent seams wherever letter strokes overlap.
 */
function WireTube({ d }: WireTubeProps) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke="#0F172A"
        strokeWidth={60.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={d}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={56}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

interface JointCapProps {
  cx: number;
  cy: number;
}

function WhiteJointCap({ cx, cy }: JointCapProps) {
  return (
    <circle
      cx={cx}
      cy={cy}
      r={28}
      fill="#FFFFFF"
      stroke="#0F172A"
      strokeWidth={2.25}
    />
  );
}

interface AccentOrbProps {
  cx: number;
  cy: number;
  fill: string;
  coreFill: string;
}

function AccentOrb({ cx, cy, fill, coreFill }: AccentOrbProps) {
  return (
    <motion.g
      whileHover={{ scale: 1.09 }}
      transition={{ type: "spring", stiffness: 360, damping: 20 }}
      style={{ originX: `${cx}px`, originY: `${cy}px` }}
      className="cursor-default"
    >
      <circle
        cx={cx}
        cy={cy}
        r={28.5}
        fill={fill}
        stroke="#0F172A"
        strokeWidth={2.25}
      />
      <circle cx={cx} cy={cy} r={7.5} fill={coreFill} />
    </motion.g>
  );
}

/**
 * Full-width geometric tubular wireframe wordmark spelling "nexora" with
 * interactive orbital accent nodes in Nexora's Cobalt, Sky, Teal & Emerald palette.
 */
export function FooterWordmark() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full select-none" aria-label="Nexora AI wordmark artwork">
        <svg
          viewBox="0 0 1280 340"
          role="img"
          aria-label="nexora"
          className="w-full h-auto block overflow-visible"
        >
          {/* Letter: n */}
          <WireTube d="M 72 278 L 72 106" />
          <WireTube d="M 72 178 C 72 106 196 106 196 178 L 196 278" />
          <WhiteJointCap cx={72} cy={278} />
          <WhiteJointCap cx={196} cy={278} />

          {/* Letter: e */}
          <WireTube d="M 278 186 L 428 186" />
          <WireTube d="M 428 186 A 76 80 0 1 0 406 260" />

          {/* Letter: x */}
          <WireTube d="M 508 126 L 618 278" />
          <WireTube d="M 618 126 L 508 278" />
          <WhiteJointCap cx={508} cy={278} />

          {/* Letter: o */}
          <WireTube d="M 768 126 A 76 76 0 1 0 768 278 A 76 76 0 1 0 768 126 Z" />

          {/* Letter: r */}
          <WireTube d="M 924 278 L 924 126" />
          <WireTube d="M 924 188 C 924 122 986 116 1020 134" />
          <WhiteJointCap cx={924} cy={278} />

          {/* Letter: a */}
          <WireTube d="M 1156 130 A 56 74 0 1 0 1156 278 A 56 74 0 1 0 1156 130 Z" />
          <WireTube d="M 1212 126 L 1212 278" />
          <WhiteJointCap cx={1212} cy={278} />

          {/* Diagonal rhythm of Nexora accent orbital nodes */}
          <AccentOrb cx={72} cy={106} fill="#2557F5" coreFill="#FFFFFF" />
          <AccentOrb cx={406} cy={260} fill="#38BDF8" coreFill="#0F172A" />
          <AccentOrb cx={563} cy={202} fill="#10B981" coreFill="#FFFFFF" />
          <AccentOrb cx={768} cy={278} fill="#02AAB0" coreFill="#FFFFFF" />
          <AccentOrb cx={1020} cy={134} fill="#4F7BFF" coreFill="#FFFFFF" />
          <AccentOrb cx={1212} cy={126} fill="#0F172A" coreFill="#38BDF8" />
        </svg>
      </div>
    </MotionConfig>
  );
}
