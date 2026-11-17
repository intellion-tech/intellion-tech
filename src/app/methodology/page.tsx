import type { Metadata } from "next";
import MethodologyView from "@/components/methodology/MethodologyView";

export const metadata: Metadata = {
  title: "Turnkey Campus Implementation | Ilm Tech — How It Works",
  description:
    "End-to-end laboratory deployment, certified engineers, and frictionless timetable integration for schools.",
};

export default function MethodologyPage() {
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
            <span>Implementation Framework</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
            Turnkey <span className="text-lime-400">Campus Implementation</span>
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            From lab setup to weekly certified instruction—zero friction for school leadership.
          </p>
        </div>

        {/* Methodology View: Roadmap + 4-Card Grid + Collapsible FAQ */}
        <MethodologyView />
      </div>
    </div>
  );
}
