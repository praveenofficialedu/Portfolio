"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { CASE_STUDIES, CaseStudy, Category } from "@/data/portfolioData";
import { useDeviceTier } from "@/hooks/useDeviceTier";

const FILTERS: { key: Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "smm", label: "Social Media" },
  { key: "design", label: "Graphic Design" },
  { key: "uiux", label: "UI/UX" },
];

function TiltCard({
  study,
  tier,
  onSelect,
}: {
  study: CaseStudy;
  tier: "mobile" | "tablet" | "desktop";
  onSelect: (s: CaseStudy) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (tier !== "desktop") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileTap={tier === "mobile" ? { scale: 0.98 } : undefined}
      animate={
        tier === "desktop"
          ? { rotateX: tilt.rx, rotateY: tilt.ry }
          : { rotateX: 0, rotateY: 0 }
      }
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      onClick={() => onSelect(study)}
      style={{ transformPerspective: 900 }}
      className="group flex w-[85%] shrink-0 snap-start cursor-pointer flex-col justify-between gap-4 rounded-3xl border border-[#D8CCF0] bg-white p-5 shadow-sm transition-shadow hover:border-[#5E439F] hover:shadow-xl hover:shadow-[#5E439F]/10 md:w-auto"
    >
      <div>
        <div className="relative h-48 overflow-hidden rounded-2xl border border-[#D8CCF0] bg-[#FAF8FE]">
          <img
            src={study.coverImage}
            alt={study.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B2E]/85 via-[#1E1B2E]/20 to-transparent" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3.5">
            <span className="font-mono-code rounded-full bg-[#1E1B2E]/70 px-2.5 py-1 text-[10px] font-semibold text-[#EFE9FB] backdrop-blur-sm">
              {study.subtitle}
            </span>
            <span className="rounded-full bg-white/90 p-1.5 text-[#3B256B] shadow-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="font-display absolute bottom-3 left-3.5 right-3.5 text-lg font-extrabold leading-tight text-white sm:text-xl">
            {study.title}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#5A5370]">
          <span>{study.role}</span>
          <span className="font-mono-code text-[#5E439F]">{study.period}</span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#5A5370]">
          {study.summary}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap gap-1.5">
          {study.kpis.map((kpi) => (
            <span
              key={kpi}
              className="font-mono-code rounded-lg border border-[#D8CCF0] bg-[#E8DFF8] px-2.5 py-1 text-[11px] font-semibold text-[#5E439F]"
            >
              {kpi}
            </span>
          ))}
        </div>
        <span className="text-xs font-bold text-[#5E439F] group-hover:underline">
          Read Case →
        </span>
      </div>
    </motion.article>
  );
}

export function CaseStudiesSection() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const tier = useDeviceTier();

  const filtered = CASE_STUDIES.filter(
    (s) => activeFilter === "all" || s.categories.includes(activeFilter)
  );

  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-10">
      <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="font-mono-code text-xs font-semibold text-[#5E439F]">
            SELECTED WORKS
          </span>
          <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-4xl">
            Case Studies &amp; Impact
          </h2>
        </div>

        {/* Spring-animated Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`relative rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  isActive
                    ? "text-white"
                    : "border border-[#D8CCF0] bg-[#FAF8FE] text-[#5A5370] hover:text-[#5E439F]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#5E439F]"
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile: Horizontal Swipe Carousel | Tablet & Desktop: 2-Column Grid */}
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible md:pb-0">
        {filtered.map((study) => (
          <TiltCard
            key={study.id}
            study={study}
            tier={tier}
            onSelect={setSelected}
          />
        ))}
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="no-scrollbar max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#D8CCF0] bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-code text-xs font-bold text-[#5E439F]">
                    {selected.subtitle} • {selected.period}
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-extrabold text-[#1E1B2E]">
                    {selected.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#5A5370]">
                    {selected.role}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="rounded-full border border-[#D8CCF0] bg-[#FAF8FE] p-2 text-[#3B256B] hover:bg-[#E8DFF8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#5A5370]">
                <div className="rounded-2xl border border-[#D8CCF0] bg-[#FAF8FE] p-4">
                  <h4 className="font-display mb-1 text-xs font-bold uppercase tracking-wider text-[#5E439F]">
                    The Challenge
                  </h4>
                  <p>{selected.problem}</p>
                </div>

                <div className="rounded-2xl border border-[#D8CCF0] bg-[#FAF8FE] p-4">
                  <h4 className="font-display mb-1 text-xs font-bold uppercase tracking-wider text-[#5E439F]">
                    Strategy
                  </h4>
                  <p>{selected.strategy}</p>
                </div>

                <div>
                  <h4 className="font-display mb-2 text-xs font-bold uppercase tracking-wider text-[#5E439F]">
                    Execution &amp; Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {selected.execution.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9D7A]" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display mb-2 text-xs font-bold uppercase tracking-wider text-[#5E439F]">
                    Creative Samples
                  </h4>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {selected.sampleImages.map((img) => (
                      <div
                        key={img.src}
                        className="overflow-hidden rounded-xl border border-[#D8CCF0] bg-[#FAF8FE]"
                      >
                        <img
                          src={img.src}
                          alt={img.label}
                          className="h-28 w-full object-cover"
                        />
                        <div className="truncate px-2 py-1 text-[11px] font-semibold text-[#3B256B]">
                          {img.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-display mb-2 text-xs font-bold uppercase tracking-wider text-[#5E439F]">
                    Tools Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[#D8CCF0] bg-[#E8DFF8] px-3 py-1 text-xs font-semibold text-[#3B256B]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
