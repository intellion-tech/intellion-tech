"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IMPLEMENTATION_STAGES } from "@/data/siteContent";
import {
  GraduationCap,
  Cpu,
  FileCheck,
  ShieldCheck,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
  Bot,
  CircuitBoard,
} from "lucide-react";

const STAGE_ICONS = [Sparkles, CircuitBoard, Bot];

const ZERO_BURDEN_CARDS = [
  {
    title: "Trained Instructors Provided",
    description: "Certified engineers conduct all weekly practical sessions on your campus.",
    icon: GraduationCap,
    badge: "Staff Included",
  },
  {
    title: "Complete Hardware Kits",
    description: "Industrial microcontrollers, sensors, and wiring for every student bench.",
    icon: Cpu,
    badge: "Zero Sourcing",
  },
  {
    title: "Lesson Plans & Assessments",
    description: "Turnkey syllabi, grading rubrics, and project portfolios fully prepared.",
    icon: FileCheck,
    badge: "100% Ready",
  },
  {
    title: "Ongoing Lab Maintenance",
    description: "All hardware repairs, component replacements, and software updates covered.",
    icon: ShieldCheck,
    badge: "Full SLA",
  },
];

const FAQS = [
  {
    question: "How does this integrate into our existing school timetable?",
    answer:
      "Modular 40-minute lessons slot directly into your standard weekly schedule or science periods. We adapt to your term dates with zero disruption to academic exams.",
  },
  {
    question: "Do our existing school teachers need robotics or AI experience?",
    answer:
      "Zero preparation required. Intellion Tech provides certified engineers who handle all lab setup, hands-on instruction, troubleshooting, and student assessments.",
  },
  {
    question: "What happens if student hardware or sensors get damaged?",
    answer:
      "All component repairs, spares, and sensor replacements are 100% managed and replaced by Intellion Tech at no additional cost under our turnkey operational agreement.",
  },
];

export default function MethodologyView() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="w-full flex flex-col gap-16">
      {/* 1. Three-Stage Implementation Roadmap */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Progressive Engineering Roadmap
            </h2>
          </div>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-md leading-relaxed">
            Multi-year skill development progressing from circuits to autonomous computer vision.
          </p>
        </div>

        {/* Roadmap Cards with Progression Connector Lines */}
        <div className="relative">
          {/* Desktop Horizontal Progression Connector Line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-lime-400/40 via-white/15 to-lime-400/40 pointer-events-none z-0" />

          {/* Mobile Vertical Progression Connector Line */}
          <div className="md:hidden absolute top-8 bottom-8 left-[38px] w-px bg-gradient-to-b from-lime-400/40 via-white/15 to-lime-400/40 pointer-events-none z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {IMPLEMENTATION_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx] || Sparkles;

              return (
                <div
                  key={stage.step}
                  className="group relative rounded-2xl bg-zinc-950/80 border border-white/[0.08] transition-colors duration-300 hover:border-lime-400/40 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-2xl font-bold text-lime-400">
                        {stage.step}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                        {stage.grades}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="size-4 text-lime-400 shrink-0" />
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-lime-300 transition-colors">
                        {stage.title}
                      </h3>
                    </div>

                    <div className="text-xs font-mono text-zinc-400 mb-3">
                      {stage.subtitle}
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                      {stage.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] text-[11px] font-mono text-lime-400 flex items-center justify-between">
                    <span>Stage {stage.step} Deliverable</span>
                    <span className="text-zinc-400">Working Build</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Four-Card Zero School Burden Grid */}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Zero School Burden Architecture
            </h2>
          </div>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-md leading-relaxed">
            We handle equipment, instruction, and safety so your faculty can focus on core academics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ZERO_BURDEN_CARDS.map((card, idx) => {
            const Icon = card.icon;

            return (
              <div
                key={idx}
                className="rounded-2xl bg-zinc-950/80 border border-white/[0.08] transition-colors duration-300 hover:border-lime-400/40 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-10 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lime-400">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-[10px] text-lime-400 bg-lime-400/10 border border-lime-400/20 px-2 py-0.5 rounded">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Three-Item Collapsible Principal FAQ */}
      <div className="flex flex-col gap-6">
        <div className="pb-4 border-b border-white/[0.08]">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Questions School Leaders Ask
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;

            return (
              <div
                key={idx}
                className="rounded-2xl bg-zinc-950/80 border border-white/[0.08] overflow-hidden transition-all"
              >
                <button
                  id={`faq-trigger-${idx}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-inset"
                >
                  <span className="text-sm sm:text-base font-bold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-4 text-lime-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${idx}`}
                    className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/[0.06] pt-3"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="rounded-3xl bg-zinc-900/90 border border-lime-400/30 shadow-[0_0_30px_rgba(163,230,53,0.08)] p-8 sm:p-12 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
            Schedule an On-Campus Walkthrough
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mb-6 leading-relaxed">
            We inspect your available room space and build a tailored timetable proposal.
          </p>
          <Link
            href="/partner"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-lime-400 text-black font-sans font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-lime-300 shadow-[0_0_24px_rgba(163,230,53,0.35)] transition-all cursor-pointer"
          >
            <span>Book Implementation Consultation</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

