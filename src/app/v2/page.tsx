"use client";

import React from "react";
import { Footer } from "@/components/layout/footer";
import { V2Navbar } from "@/components/v2/v2-navbar";
import { V2Hero } from "@/components/v2/v2-hero";
import { V2MetricsGrid } from "@/components/v2/v2-metrics-grid";
import { V2WorkspaceSplit } from "@/components/v2/v2-workspace-split";
import { V2TabbedSection } from "@/components/v2/v2-tabbed-section";
import { V2ThreeCardGrid } from "@/components/v2/v2-three-card-grid";
import { V2IntegrationsSplit } from "@/components/v2/v2-integrations-split";
import { V2ConsoleShowcase } from "@/components/v2/v2-console-showcase";

export default function V2ShowcasePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-[#111111]">
      <V2Navbar />

      <main className="flex-1">
        {/* 1. Orbital Concentric Hero + Floating Pods + Stacked Activity Cards + Trusted Strip */}
        <V2Hero />

        {/* 2. 2x2 Quadrant Metrics with Cross Hairlines */}
        <V2MetricsGrid />

        {/* 3. Split All-in-One Workspace Cards */}
        <V2WorkspaceSplit />

        {/* 4. Interactive Accessible Tablist + Stacked Notification Container */}
        <V2TabbedSection />

        {/* 5. 3-Column Feature Trio (Stacked Connectors / Integration Popover / Progress Upload) */}
        <V2ThreeCardGrid />

        {/* 6. Split Integration Rows + Team Avatar Cluster */}
        <V2IntegrationsSplit />

        {/* 7. Bottom Full Dashboard Board over Sky Halo */}
        <V2ConsoleShowcase />
      </main>

      <Footer />
    </div>
  );
}
