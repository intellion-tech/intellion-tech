"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FLAGSHIP_PROGRAMS, ProgramItem } from "@/data/siteContent";
import {
  Bot,
  CircuitBoard,
  Eye,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Clock,
  GraduationCap,
  Layers,
} from "lucide-react";

const MODULE_ICONS = [Bot, CircuitBoard, Eye, Sparkles];

export default function ProgramsExplorer() {
  const [activeId, setActiveId] = useState<string>(FLAGSHIP_PROGRAMS[0].id);

  const activeProgram: ProgramItem =
    FLAGSHIP_PROGRAMS.find((p) => p.id === activeId) || FLAGSHIP_PROGRAMS[0];
  const activeIndex = FLAGSHIP_PROGRAMS.findIndex((p) => p.id === activeId);
  const ActiveIcon = MODULE_ICONS[activeIndex] || Bot;

  return (
    <div className="w-full flex flex-col gap-10">
      {/* Module Selector Navigation Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 p-1.5 rounded-2xl bg-zinc-950/80 border border-white/10">
        {FLAGSHIP_PROGRAMS.map((prog, idx) => {
          const Icon = MODULE_ICONS[idx] || Bot;
          const isActive = prog.id === activeId;

          return (
            <button
              key={prog.id}
              type="button"
              onClick={() => setActiveId(prog.id)}
              className={`flex flex-col items-start gap-1 p-3 sm:p-4 rounded-xl text-left transition-all cursor-pointer ${
                isActive
                  ? "bg-zinc-900 border border-lime-400/40 text-white shadow-[0_0_20px_rgba(163,230,53,0.15)]"
                  : "border border-transparent text-zinc-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`size-6 rounded-md flex items-center justify-center text-xs ${
                    isActive ? "bg-lime-400/20 text-lime-400" : "bg-white/5 text-zinc-400"
                  }`}
                >
                  <Icon className="size-3.5" />
                </span>
                <span className="font-mono text-[10px] text-zinc-500">{prog.gradeBand}</span>
              </div>
              <span className="font-bold text-xs sm:text-sm mt-1 line-clamp-1">
                {prog.title}
              </span>
              <span className="text-[10px] font-mono text-lime-400">{prog.duration}</span>
            </button>
          );
        })}
      </div>

      {/* Active Module Scannable Card */}
      <div className="rounded-3xl border border-white/10 bg-zinc-950/70 p-6 sm:p-8 lg:p-10 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 size-48 rounded-full bg-lime-400/[0.04] blur-3xl" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            {/* Badges Strip */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/25 text-lime-400 font-mono text-xs font-semibold">
                <GraduationCap className="size-3.5" />
                <span>{activeProgram.gradeBand}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 font-mono text-xs">
                <Clock className="size-3.5 text-lime-400" />
                <span>{activeProgram.duration}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 font-mono text-xs">
                <Cpu className="size-3.5 text-lime-400" />
                <span>Hardware Included</span>
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white flex items-center gap-3">
              <ActiveIcon className="size-6 text-lime-400 shrink-0" />
              <span>{activeProgram.title}</span>
            </h2>

            <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
              {activeProgram.summary}
            </p>
          </div>

          <Link
            href="/partner"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-lime-400 text-black font-sans font-bold text-xs uppercase tracking-wider hover:bg-lime-300 shadow-[0_0_18px_rgba(163,230,53,0.3)] transition-all shrink-0 cursor-pointer"
          >
            <span>Request Module Demo</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        {/* 2-Column Scannable Content: Syllabus Milestones + Lab Tools */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8">
          {/* Syllabus Milestones (3 Short Bullets) */}
          <div className="md:col-span-7 flex flex-col gap-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-lime-400 flex items-center gap-2">
              <Layers className="size-4" />
              <span>Syllabus Milestones</span>
            </h3>

            <div className="flex flex-col gap-3">
              {activeProgram.syllabus.map((milestone, mIdx) => (
                <div
                  key={mIdx}
                  className="flex items-start gap-3 p-3.5 rounded-xl border border-white/10 bg-zinc-900/50"
                >
                  <span className="font-mono text-xs font-bold text-lime-400 size-6 rounded-full bg-lime-400/10 border border-lime-400/20 flex items-center justify-center shrink-0 mt-0.5">
                    {mIdx + 1}
                  </span>
                  <div className="text-xs sm:text-sm text-zinc-200 font-medium">
                    {milestone}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Key Hardware */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-lime-400 flex items-center gap-2">
              <Cpu className="size-4" />
              <span>Lab Hardware &amp; Software</span>
            </h3>

            <div className="flex flex-col gap-2.5">
              {activeProgram.tools.map((tool, tIdx) => (
                <div
                  key={tIdx}
                  className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-zinc-900/40 text-xs text-zinc-300"
                >
                  <CheckCircle2 className="size-4 text-lime-400 shrink-0" />
                  <span className="font-mono">{tool}</span>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl border border-lime-400/20 bg-lime-400/5 text-xs text-zinc-400 leading-relaxed mt-2">
              <span className="text-lime-400 font-bold">100% Hands-On:</span> Students build physical working systems every class session.
            </div>
          </div>
        </div>
      </div>

      {/* All 4 Programs at a Glance Grid */}
      <div className="flex flex-col gap-5 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-mono uppercase tracking-widest text-zinc-400">
            Full Curriculum Map
          </h3>
          <span className="text-xs font-mono text-lime-400">Grades 4 through 12</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FLAGSHIP_PROGRAMS.map((prog, idx) => {
            const Icon = MODULE_ICONS[idx] || Bot;
            const isCurrent = prog.id === activeId;

            return (
              <div
                key={prog.id}
                onClick={() => setActiveId(prog.id)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isCurrent
                    ? "border-lime-400 bg-zinc-900/80"
                    : "border-white/10 bg-zinc-950/60 hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] text-zinc-400 bg-white/5 px-2 py-0.5 rounded">
                      {prog.gradeBand}
                    </span>
                    <span className="font-mono text-[10px] text-lime-400">
                      {prog.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="size-4 text-lime-400 shrink-0" />
                    <h4 className="font-bold text-xs sm:text-sm text-white line-clamp-1">
                      {prog.title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed mb-3">
                    {prog.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
                  {prog.tools.map((t, i) => (
                    <span
                      key={i}
                      className="text-[9px] font-mono text-zinc-400 bg-black px-1.5 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

