"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <footer id="contact" className="mx-auto max-w-6xl px-5 pb-24 pt-6 lg:pb-14">
      <div className="grid grid-cols-1 gap-8 rounded-3xl bg-gradient-to-br from-[#5E439F] to-[#3B256B] p-7 text-white shadow-xl shadow-[#5E439F]/20 lg:grid-cols-12 lg:p-11">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <span className="font-mono-code inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#EFE9FB]">
              LET’S COLLABORATE
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Let’s Grow Your Brand Together
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E9D5FF] sm:text-base">
              Looking for a Social Media Manager who designs like a creative
              studio and optimizes like an analyst? Reach out directly.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#3B256B] transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" />
              {PROFILE.phone}
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#A7F3D0]" />
                  Email Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Email
                </>
              )}
            </button>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.behanceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              Behance
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-3 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md lg:col-span-6"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Mail className="h-4 w-4" />
            Send a Quick Brief
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              required
              type="text"
              placeholder="Your Name"
              className="rounded-xl border border-white/20 bg-white/15 px-3.5 py-2.5 text-sm text-white placeholder-[#E9D5FF] outline-none focus:border-white"
            />
            <input
              required
              type="email"
              placeholder="Your Email"
              className="rounded-xl border border-white/20 bg-white/15 px-3.5 py-2.5 text-sm text-white placeholder-[#E9D5FF] outline-none focus:border-white"
            />
          </div>
          <textarea
            required
            rows={3}
            placeholder="Tell me about your brand, social goals, or design project..."
            className="w-full rounded-xl border border-white/20 bg-white/15 px-3.5 py-2.5 text-sm text-white placeholder-[#E9D5FF] outline-none focus:border-white"
          />
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#3B256B] transition-colors hover:bg-[#EFE9FB]"
          >
            {sent ? (
              <>
                <Check className="h-4 w-4 text-[#0F9D7A]" />
                Message Noted! Opening Email Client...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>

      <p className="mt-6 text-center text-xs font-medium text-[#5A5370]">
        © {new Date().getFullYear()} {PROFILE.name} • Social Media Manager &amp;
        Graphic Designer
      </p>
    </footer>
  );
}
