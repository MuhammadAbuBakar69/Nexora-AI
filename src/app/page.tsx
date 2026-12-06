"use client";

import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/landing/hero";
import { MetricsSection } from "@/components/landing/metrics";
import { ScrollStorySection } from "@/components/landing/scroll-story-section";
import {
  ConsoleShowcaseSection,
  IntegrationsSplitSection,
  TabbedWorkflowSection,
  ThreeCardFeatureGrid,
  WorkspaceSplitSection,
} from "@/components/landing/modern-showcase-sections";
import {
  EdgeParallaxSection,
  ModelVelocityRailSection,
} from "@/components/landing/minimal-scroll-showcases";
import { DeveloperSection } from "@/components/landing/developer-section";
import { SecurityComplianceSection } from "@/components/landing/security-compliance";
import { InteractiveGatewaySimulator } from "@/components/landing/interactive-gateway-simulator";
import { PricingPreview } from "@/components/landing/pricing-preview";
import { FaqSection } from "@/components/landing/faq";
import { CtaBanner } from "@/components/landing/cta-banner";
import GhostFibers from "@/components/ui/ghost-fibers";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">

      <Navbar />

      <main className="flex-1">
        {/* 1. Three.js Orbital Field + GSAP Typography + Anime.js Stacked Live Feed */}
        <Hero />

        {/* 2. 2x2 Metrics Grid with GSAP Counters */}
        <MetricsSection />

        {/* 3–16. Shared GhostFibers WebGL2 backdrop starting at Request Lifecycle */}
        <div className="relative bg-white overflow-x-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none sticky top-0 z-0 h-screen -mb-[100vh] w-full overflow-hidden"
          >
            <GhostFibers
              glowColor="#3B6EFF"
              lineColor="#2557F5"
              secondaryColor="#7DD3FC"
              layers={3}
              twist={1.2}
              threads={72}
              fiberStyle="dots"
              depthOfField={0.85}
              hoverEffect="focus"
              intro={true}
              mouseInteraction={true}
              lightMode={true}
              brightness={0.42}
              grain={0.02}
              vignette={0.35}
            />
          </div>

          <div className="relative z-10">
            {/* 3. Scroll-Driven 4-Stage Gateway Request Lifecycle (Scrollytelling) */}
            <ScrollStorySection />

            {/* 4. Split All-in-One Gateway & Billing Workspace Cards */}
            <WorkspaceSplitSection />

            {/* 5. Interactive Tabbed Workflow (Routing / Quotas / Security) with Anime.js */}
            <TabbedWorkflowSection />

            {/* 6. 32 Global PoPs + Dual-Layer Scroll Parallax Depth Stack */}
            <EdgeParallaxSection />

            {/* 7. Unified Model Catalog + Opposing Scroll-Scrubbed Capability Rails */}
            <ModelVelocityRailSection />

            {/* 8. 3-Column Feature Cards */}
            <ThreeCardFeatureGrid />

            {/* 9. Split Platform Integrations & Pakistani Payment Rails */}
            <IntegrationsSplitSection />

            {/* 10. Drop-In Two-Line OpenAI-Compatible SDK Terminal */}
            <DeveloperSection />

            {/* 11. Full Nexora Console Preview with Three.js Ambient Field */}
            <ConsoleShowcaseSection />

            {/* 12. Enterprise Zero-Data Retention & Governance Pillars */}
            <SecurityComplianceSection />

            {/* 13. Interactive Gateway Simulator */}
            <div id="sandbox">
              <InteractiveGatewaySimulator />
            </div>

            {/* 14. Commercial Pricing & Safepay / PayFast / SadaPay Checkout */}
            <PricingPreview />

            {/* 15. FAQ */}
            <div id="faq">
              <FaqSection />
            </div>

            {/* 16. Minimal Closing Call to Action */}
            <CtaBanner />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
