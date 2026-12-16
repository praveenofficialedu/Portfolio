"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Heart, Mail, Sparkles, TrendingUp } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { useDeviceTier } from "@/hooks/useDeviceTier";

export function HeroSection() {
  const tier = useDeviceTier();

  return (
    <section className="mx-auto max-w-6xl px-5 pb-10 pt-10 md:pt-14 lg:py-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D8CCF0] bg-[#E8DFF8] px-3.5 py-1.5 text-xs font-bold text-[#5E439F]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#0F9D7A]" />
            {PROFILE.availability}
          </div>

          <h1 className="font-display mb-5 text-4xl leading-[1.04] font-extrabold tracking-tight text-[#1E1B2E] sm:text-5xl lg:text-6xl">
            Editorial <span className="text-[#5E439F]">Visuals</span>.
            <br />
            Measurable <span className="text-[#5E439F]">Growth</span>.
          </h1>

          <p className="mb-7 max-w-xl text-base leading-relaxed text-[#5A5370] sm:text-lg">
            I’m <strong className="text-[#1E1B2E]">{PROFILE.name}</strong> — a{" "}
            <strong className="text-[#3B256B]">Social Media Manager</strong> &amp;{" "}
            <strong className="text-[#3B256B]">Graphic Designer</strong> combining
            scroll-stopping creatives, Meta Ads strategy, Figma UI/UX, and a B.Tech
            in AI &amp; Data Science to turn brand feeds into growth engines.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={tier === "desktop" ? { y: -2 } : undefined}
              whileTap={{ scale: 0.97 }}
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[#5E439F] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#5E439F]/20 transition-colors hover:bg-[#3B256B]"
            >
              Explore Case Studies
              <ArrowDown className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileHover={tier === "desktop" ? { y: -2 } : undefined}
              whileTap={{ scale: 0.97 }}
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8CCF0] bg-white px-5 py-3 text-sm font-semibold text-[#3B256B] transition-colors hover:border-[#5E439F] hover:bg-[#FAF8FE]"
            >
              <Mail className="h-4 w-4 text-[#5E439F]" />
              {PROFILE.email}
            </motion.a>
          </div>
        </motion.div>

        {/* Right Asymmetric Bento */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-3.5 lg:col-span-5"
        >
          <motion.div
            whileHover={tier === "desktop" ? { y: -4 } : undefined}
            className="rounded-2xl border border-[#D8CCF0] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="font-mono-code mb-2.5 inline-flex items-center gap-1 rounded-full border border-[#D8CCF0] bg-[#FAF8FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#5E439F]">
              <TrendingUp className="h-3 w-3 text-[#0F9D7A]" />
              CURRENT ROLE
            </span>
            <div className="font-display text-2xl font-extrabold text-[#5E439F] sm:text-3xl">
              SMM
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5A5370]">
              Lynx Eye Digital Marketing • Multi-client Meta Ads &amp; Brand Growth
            </p>
          </motion.div>

          <motion.div
            whileHover={tier === "desktop" ? { y: -4 } : undefined}
            className="rounded-2xl border border-[#D8CCF0] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="font-mono-code mb-2.5 inline-flex items-center gap-1 rounded-full border border-[#D8CCF0] bg-[#FAF8FE] px-2.5 py-0.5 text-[11px] font-semibold text-[#5E439F]">
              <Sparkles className="h-3 w-3 text-[#5E439F]" />
              TECH + UX
            </span>
            <div className="font-display text-2xl font-extrabold text-[#5E439F] sm:text-3xl">
              AI + UX
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5A5370]">
              B.Tech AI &amp; Data Science + Figma UI/UX Prototyping
            </p>
          </motion.div>

          <motion.div
            whileHover={tier === "desktop" ? { y: -4 } : undefined}
            className="col-span-2 rounded-2xl border border-[#D8CCF0] bg-[#FAF8FE] p-5 shadow-md shadow-[#5E439F]/5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code rounded-full border border-[#D8CCF0] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#5E439F]">
                SOCIAL FEED AESTHETIC
              </span>
              <span className="font-mono-code inline-flex items-center gap-1 text-[11px] font-bold text-[#E85D75]">
                <Heart className="h-3 w-3 fill-[#E85D75]" />
                Brand Consistency
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-3 gap-2.5">
              {[
                { label: "Lynx Eye", src: "/works/lynx-cosmic-tny.png" },
                { label: "FACE Prep", src: "/works/face-ig1.jpg" },
                { label: "Musike UI", src: "/works/musike-ui.png" },
              ].map((tile) => (
                <motion.a
                  key={tile.label}
                  href="#gallery"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-[#D8CCF0] bg-white shadow-sm"
                >
                  <img
                    src={tile.src}
                    alt={tile.label}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1B2E]/85 to-transparent px-2 py-1.5 text-[10px] font-bold text-white">
                    {tile.label}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
