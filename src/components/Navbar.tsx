"use client";

import React from "react";
import { ArrowUpRight, Briefcase, Home, Layers, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolioData";

export function Navbar() {
  return (
    <>
      {/* Top Sticky Bar (All devices, full links on Tablet & Desktop) */}
      <header className="sticky top-0 z-50 border-b border-[#D8CCF0] bg-[#F3EFFA]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a
            href="#"
            className="font-display flex items-center gap-2 text-lg font-extrabold tracking-tight text-[#5E439F]"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#5E439F]" />
            {PROFILE.name}
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#5A5370] lg:flex">
            <a href="#work" className="transition-colors hover:text-[#5E439F]">
              Case Studies
            </a>
            <a href="#gallery" className="transition-colors hover:text-[#5E439F]">
              Design Showcase
            </a>
            <a href="#skills" className="transition-colors hover:text-[#5E439F]">
              Toolkit
            </a>
            <a href="#experience" className="transition-colors hover:text-[#5E439F]">
              Experience
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#5E439F] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#3B256B] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Hire Me
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Floating Bottom Glass Dock (< 1024px) */}
      <nav
        aria-label="Mobile and tablet bottom navigation"
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#D8CCF0] bg-white/90 px-2.5 py-2 shadow-xl shadow-[#5E439F]/15 backdrop-blur-xl lg:hidden"
      >
        <a
          href="#"
          className="flex items-center gap-1 rounded-full bg-[#5E439F] px-3.5 py-1.5 text-xs font-bold text-white"
        >
          <Home className="h-3.5 w-3.5" />
          Home
        </a>
        <a
          href="#work"
          className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#5A5370] active:bg-[#E8DFF8]"
        >
          <Briefcase className="h-3.5 w-3.5" />
          Work
        </a>
        <a
          href="#gallery"
          className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#5A5370] active:bg-[#E8DFF8]"
        >
          <Layers className="h-3.5 w-3.5" />
          Design
        </a>
        <a
          href="#contact"
          className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#5A5370] active:bg-[#E8DFF8]"
        >
          <Mail className="h-3.5 w-3.5" />
          Hire
        </a>
      </nav>
    </>
  );
}
