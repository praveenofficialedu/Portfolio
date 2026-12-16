"use client";

import React from "react";

const ITEMS = [
  "META ADS MANAGER",
  "FIGMA UI/UX",
  "ADOBE PHOTOSHOP",
  "PREMIERE PRO",
  "SOCIAL STRATEGY",
  "AI CONTENT WORKFLOWS",
  "SEMRUSH & ANALYTICS",
  "BRAND IDENTITY",
];

export function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="my-6 overflow-hidden border-y border-[#D8CCF0] bg-[#E8DFF8] py-3.5">
      <div className="animate-marquee items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <React.Fragment key={`${item}-${idx}`}>
            <span className="font-display text-sm font-bold tracking-wide text-[#3B256B]">
              {item}
            </span>
            <span className="text-sm font-bold text-[#5E439F]">✦</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
