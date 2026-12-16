"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "mobile" | "tablet" | "desktop";

/**
 * Tracks viewport width to enable device-specific layouts and Framer Motion animations:
 * - mobile (< 768px): swipe-snap carousels, touch-scale feedback, bottom dock
 * - tablet (768px - 1023px): 2-column hybrid grids, spring-filtered tabs
 * - desktop (>= 1024px): 3D tilt perspective cards, asymmetric bento, parallax
 */
export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>("desktop");

  useEffect(() => {
    const updateTier = () => {
      const w = window.innerWidth;
      if (w < 768) setTier("mobile");
      else if (w < 1024) setTier("tablet");
      else setTier("desktop");
    };

    updateTier();
    window.addEventListener("resize", updateTier);
    return () => window.removeEventListener("resize", updateTier);
  }, []);

  return tier;
}
