"use client";

import React, { useEffect, useState } from "react";

interface ClientOrbitalFieldProps {
  paused?: boolean;
  className?: string;
}

/**
 * Loads ThreeOrbitalField purely inside a client-side useEffect without next/dynamic,
 * keeping WebGL code-split in the browser while avoiding Next.js app-dynamic SSR chunk issues.
 */
export function ClientOrbitalField({
  paused = false,
  className = "",
}: ClientOrbitalFieldProps) {
  const [OrbitalComp, setOrbitalComp] = useState<React.ComponentType<{
    paused?: boolean;
    className?: string;
  }> | null>(null);

  useEffect(() => {
    let mounted = true;
    import("@/components/animations/three-orbital-field").then((mod) => {
      if (mounted) {
        setOrbitalComp(() => mod.ThreeOrbitalField);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!OrbitalComp) return null;
  return <OrbitalComp paused={paused} className={className} />;
}
