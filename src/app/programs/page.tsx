import type { Metadata } from "next";
import Link from "next/link";
import ProgramsExplorer from "@/components/programs/ProgramsExplorer";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "K-12 AI & Robotics Curriculum | Ilm Tech",
  description:
    "Modular hands-on AI, robotics, and physical computing curriculum for Grades 4 through 12.",
};

export default function ProgramsPage() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white pt-24 pb-20 px-4 sm:px-6 md:px-10">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-lime-400/[0.04] blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12 sm:gap-14">
        {/* Compact Page Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-lime-400/30 bg-lime-400/10 text-lime-400 text-xs font-mono uppercase tracking-widest mb-4">
            <span>Academic Curriculum</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
            K-12 <span className="text-lime-400">AI &amp; Robotics Curriculum</span>
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Progressive, hands-on engineering pathways designed for standard school timetables.
          </p>
        </div>

        {/* Interactive Card/Tab Explorer */}
        <ProgramsExplorer />

        {/* Bottom CTA Banner */}
        <div className="rounded-3xl border border-lime-400/30 bg-gradient-to-b from-zinc-950 via-zinc-900/60 to-black p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-[450px] h-[200px] bg-lime-400/[0.05] blur-[90px] rounded-full" />
          </div>

          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Request Full Syllabus &amp; Lab Requirements
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm mb-6 leading-relaxed">
              We provide lesson guides, hardware lists, and timetabling recommendations for your campus.
            </p>
            <Link
              href="/partner"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-lime-400 text-black font-sans font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-lime-300 shadow-[0_0_24px_rgba(163,230,53,0.35)] hover:shadow-[0_0_35px_rgba(163,230,53,0.55)] transition-all cursor-pointer"
            >
              <span>Book a Campus Demo</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
