"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCES,
  SKILL_GROUPS,
} from "@/data/portfolioData";

export function SkillsAndExperience() {
  return (
    <>
      {/* Skills & Tools Bento (Mirrors Resume's Lavender Sidebar) */}
      <section id="skills" className="mx-auto max-w-6xl px-5 py-8">
        <div className="rounded-3xl border border-[#D8CCF0] bg-[#E8DFF8] p-6 sm:p-9">
          <div className="mb-7">
            <span className="font-mono-code text-xs font-semibold text-[#5E439F]">
              CAPABILITIES
            </span>
            <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-4xl">
              Creative, AI &amp; Growth Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl border border-[#D8CCF0] bg-white p-5 shadow-sm"
              >
                <div className="mb-3.5 flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: group.accent }}
                  />
                  <h3 className="font-display text-base font-bold text-[#5E439F]">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#D8CCF0] bg-[#FAF8FE] px-3 py-1 text-xs font-semibold text-[#3B256B]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience, Certificates & Education */}
      <section id="experience" className="mx-auto max-w-6xl px-5 py-12">
        <div className="mb-7">
          <span className="font-mono-code text-xs font-semibold text-[#5E439F]">
            CAREER PATH
          </span>
          <h2 className="font-display mt-1 text-3xl font-extrabold tracking-tight text-[#1E1B2E] sm:text-4xl">
            Experience &amp; Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="flex flex-col justify-between rounded-2xl border border-[#D8CCF0] border-l-4 border-l-[#5E439F] bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#1E1B2E]">
                    {exp.role}
                  </h3>
                  <span className="font-mono-code text-xs font-semibold text-[#5E439F]">
                    {exp.period}
                  </span>
                </div>
                <div className="mt-1 text-sm font-semibold text-[#3B256B]">
                  {exp.company}, {exp.location}
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-[#5A5370]">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5E439F]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificates + Education Row */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#D8CCF0] bg-white p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-[#5E439F]">
              <Award className="h-5 w-5" />
              <h3 className="font-display text-lg font-bold">Certificates</h3>
            </div>
            <ul className="space-y-2.5 text-sm text-[#5A5370]">
              {CERTIFICATES.map((cert) => (
                <li key={cert} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F9D7A]" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#D8CCF0] bg-white p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-[#5E439F]">
              <GraduationCap className="h-5 w-5" />
              <h3 className="font-display text-lg font-bold">Education</h3>
            </div>
            <div className="space-y-3">
              {EDUCATION.map((edu) => (
                <div key={edu.degree}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-bold text-[#1E1B2E]">
                      {edu.degree}
                    </div>
                    <span className="font-mono-code rounded-full bg-[#E8DFF8] px-2.5 py-0.5 text-xs font-bold text-[#5E439F]">
                      {edu.score}
                    </span>
                  </div>
                  <div className="text-xs text-[#5A5370]">
                    {edu.institution} • {edu.period}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
