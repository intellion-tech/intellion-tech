"use client";

import React from "react";
import { VALUE_PILLARS } from "@/data/siteContent";
import { GraduationCap, Cpu, Clock, Check } from "lucide-react";

const PILLAR_ICONS = [GraduationCap, Cpu, Clock];

const PILLAR_BULLETS = [
  ["Dedicated on-campus engineers", "End-to-end syllabus & assessments"],
  ["Industrial microcontrollers & sensors", "Zero plastic blocks or toys"],
  ["Slots into 40-minute periods", "No academic calendar disruption"],
];

interface ValuePillarsBentoProps {
  showTopBorder?: boolean;
}

export default function ValuePillarsBento({ showTopBorder = true }: ValuePillarsBentoProps) {
  return (
    <section
      className={`relative z-20 w-full bg-black text-white py-16 sm:py-20 px-4 sm:px-6 md:px-10 ${
        showTopBorder ? "border-t border-white/10" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 sm:pb-10 border-b border-white/[0.08]">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              Why Schools Partner With <span className="text-lime-400">Intellion Tech</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-md leading-relaxed">
            Turnkey physical engineering and AI curricula designed specifically for school leadership.
          </p>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-8 sm:mt-10">
          {VALUE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] || Cpu;
            const bullets = PILLAR_BULLETS[idx] || [];

            return (
              <div
                key={pillar.id}
                className="group relative rounded-2xl bg-zinc-950/80 border border-white/[0.08] transition-colors duration-300 hover:border-lime-400/40 p-6 sm:p-7 flex flex-col justify-between"
              >
                {/* Subtle Hover Glow */}
                <div className="pointer-events-none absolute -top-16 -right-16 size-36 rounded-full bg-lime-400/[0.04] blur-2xl group-hover:bg-lime-400/[0.1] transition-colors" />

                <div>
                  {/* Top Bar: Icon + Metric Badge */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="size-10 rounded-xl bg-lime-400/10 border border-lime-400/25 flex items-center justify-center text-lime-400">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-lime-400 bg-lime-400/10 border border-lime-400/20 px-2.5 py-1 rounded-full">
                      {pillar.metric}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-lime-300 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                </div>

                {/* Micro-Bullets */}
                <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                  {bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                      <Check className="size-3.5 text-lime-400 shrink-0" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

