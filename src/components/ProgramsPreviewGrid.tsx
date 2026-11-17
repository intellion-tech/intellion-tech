"use client";

import React from "react";
import Link from "next/link";
import { FLAGSHIP_PROGRAMS } from "@/data/siteContent";
import { ArrowUpRight, ArrowRight, Bot, CircuitBoard, Eye, Sparkles } from "lucide-react";

const PROGRAM_ICONS = [Bot, CircuitBoard, Eye, Sparkles];

export default function ProgramsPreviewGrid() {
  return (
    <section className="relative z-20 w-full bg-black text-white py-16 sm:py-20 px-4 sm:px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 sm:pb-10 border-b border-white/10">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-lime-400 mb-2">
              Academic Pathway
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              Flagship <span className="text-lime-400">Programs</span>
            </h2>
          </div>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-md leading-relaxed">
            Hands-on AI and physical robotics curricula structured for Grades 4 through 12.
          </p>
        </div>

        {/* 4-Card Compact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-8 sm:mt-10">
          {FLAGSHIP_PROGRAMS.map((prog, idx) => {
            const Icon = PROGRAM_ICONS[idx] || Bot;

            return (
              <Link
                key={prog.id}
                href="/programs"
                className="group relative rounded-2xl border border-white/10 bg-zinc-950/70 p-5 sm:p-6 hover:border-lime-400/40 hover:bg-zinc-900/60 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                {/* Subtle Hover Glow */}
                <div className="pointer-events-none absolute -top-14 -right-14 size-32 rounded-full bg-lime-400/[0.03] blur-xl group-hover:bg-lime-400/[0.08] transition-colors" />

                <div>
                  {/* Top Bar: Grade Band + Duration */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[10px] sm:text-[11px] font-medium text-zinc-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                      {prog.gradeBand}
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-lime-400">
                      {prog.duration}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="size-7 rounded-lg bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lime-400 shrink-0">
                      <Icon className="size-4" />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-lime-300 transition-colors line-clamp-2">
                      {prog.title}
                    </h3>
                  </div>

                  {/* Summary */}
                  <p className="text-zinc-400 text-xs leading-relaxed mb-4">
                    {prog.summary}
                  </p>
                </div>

                {/* Hardware/Software Tools Tags */}
                <div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10 mb-4">
                    {prog.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono text-zinc-400 bg-black/40 border border-white/10 px-2 py-0.5 rounded"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Card Action Link */}
                  <div className="flex items-center justify-between text-xs font-semibold text-lime-400 group-hover:text-lime-300 transition-colors pt-1">
                    <span>View Curriculum</span>
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA Action Button */}
        <div className="flex justify-center mt-10">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-lime-400/40 bg-lime-400/10 hover:bg-lime-400 hover:text-black text-lime-400 text-xs sm:text-sm font-sans font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(163,230,53,0.15)] hover:shadow-[0_0_25px_rgba(163,230,53,0.4)] cursor-pointer"
          >
            <span>View Full Curriculum &amp; Syllabus</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

