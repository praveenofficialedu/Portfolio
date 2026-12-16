"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText, Maximize2, X } from "lucide-react";
import {
  DESIGN_WORKS,
  DesignWorkItem,
  GalleryFilter,
  PDF_RESOURCES,
  PROFILE,
} from "@/data/portfolioData";
import { useDeviceTier } from "@/hooks/useDeviceTier";

const GALLERY_TABS: { key: GalleryFilter; label: string }[] = [
  { key: "all", label: "All Works" },
  { key: "lynx", label: "Lynx Eye" },
  { key: "faceprep", label: "FACE Prep" },
  { key: "uiux", label: "App UI/UX" },
  { key: "print", label: "Print & Events" },
];

export function DesignGallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [lightbox, setLightbox] = useState<DesignWorkItem | null>(null);
  const tier = useDeviceTier();

  const items = DESIGN_WORKS.filter(
    (w) => filter === "all" || w.filterGroup === filter
  );

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono-code text-xs font-semibold text-[#5E439F]">
            REAL PORTFOLIO CREATIVES
          </span>
          <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-4xl">
            Graphic Design &amp; Social Gallery
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#5A5370] sm:text-base">
            Actual client campaigns, Instagram/LinkedIn posts, festive posters,
            and Figma app UI designs from Praveen’s portfolio.
          </p>
        </div>

        <a
          href={PROFILE.driveFolderUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#D8CCF0] bg-white px-4 py-2 text-xs font-bold text-[#5E439F] shadow-sm transition-colors hover:border-[#5E439F] hover:bg-[#FAF8FE]"
        >
          Open Full Google Drive
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {GALLERY_TABS.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                active
                  ? "bg-[#5E439F] text-white"
                  : "border border-[#D8CCF0] bg-white text-[#5A5370] hover:border-[#5E439F] hover:text-[#5E439F]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Mobile: Horizontal Snap Carousel | Tablet: 2-Col | Desktop: 4-Col */}
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
            whileHover={tier === "desktop" ? { y: -5 } : undefined}
            whileTap={tier === "mobile" ? { scale: 0.97 } : undefined}
            onClick={() => setLightbox(item)}
            className="group flex w-[76%] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#D8CCF0] bg-white shadow-sm transition-shadow hover:border-[#5E439F] hover:shadow-xl hover:shadow-[#5E439F]/10 md:w-auto"
          >
            <div className="relative aspect-[4/4] overflow-hidden bg-[#FAF8FE]">
              <img
                src={item.imageSrc}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="font-mono-code absolute left-3 top-3 rounded-full bg-[#1E1B2E]/75 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                {item.format}
              </span>
              <span className="absolute bottom-3 right-3 rounded-full bg-white/90 p-1.5 text-[#3B256B] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="p-4">
              <div className="text-[11px] font-semibold text-[#5E439F]">
                {item.clientOrCategory}
              </div>
              <h3 className="font-display mt-0.5 text-sm font-bold text-[#1E1B2E]">
                {item.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Editorial PDFs (Book Covers, Newsletters, UI Portfolio PDF) */}
      <div className="mt-8 rounded-3xl border border-[#D8CCF0] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#3B256B]">
          <FileText className="h-4 w-4 text-[#5E439F]" />
          Editorial Print, Book Covers &amp; UI/UX PDFs
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PDF_RESOURCES.map((pdf) => (
            <a
              key={pdf.title}
              href={pdf.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#D8CCF0] bg-[#FAF8FE] p-3.5 transition-colors hover:border-[#5E439F] hover:bg-[#E8DFF8]/60"
            >
              <div>
                <div className="font-mono-code text-[10px] font-semibold text-[#5E439F]">
                  {pdf.category}
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#1E1B2E]">
                  {pdf.title}
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5E439F]" />
            </a>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-[#D8CCF0] bg-white shadow-2xl"
            >
              <button
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-[#3B256B] shadow-md hover:bg-[#E8DFF8]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="max-h-[75vh] overflow-auto bg-[#FAF8FE] p-3 sm:p-5">
                <img
                  src={lightbox.imageSrc}
                  alt={lightbox.title}
                  className="mx-auto max-h-[68vh] w-auto rounded-2xl object-contain"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#D8CCF0] px-5 py-3.5">
                <div>
                  <div className="text-xs font-semibold text-[#5E439F]">
                    {lightbox.clientOrCategory}
                  </div>
                  <div className="font-display text-base font-bold text-[#1E1B2E]">
                    {lightbox.title}
                  </div>
                </div>
                <span className="font-mono-code rounded-full bg-[#E8DFF8] px-3 py-1 text-xs font-semibold text-[#3B256B]">
                  {lightbox.format}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
