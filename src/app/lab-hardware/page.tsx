import type { Metadata } from "next";
import HardwareExplorer from "@/components/hardware/HardwareExplorer";

export const metadata: Metadata = {
  title: "Industry-Standard Lab Equipment | Ilm Tech — Real Hardware",
  description:
    "Explore our industrial microcontrollers, physical sensors, embedded circuits, and edge AI hardware inventory.",
};

export default function LabHardwarePage() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white pt-24 pb-20 px-4 sm:px-6 md:px-10">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-lime-400/[0.04] blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-10 sm:gap-12">
        {/* Compact Page Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-lime-400/30 bg-lime-400/10 text-lime-400 text-xs font-mono uppercase tracking-widest mb-4">
            <span>Hardware Architecture</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3">
            Industry-Standard <span className="text-lime-400">Lab Equipment</span>
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Professional microcontrollers, vision sensors, and circuits—zero plastic toys.
          </p>
        </div>

        {/* Marquee Ticker & Filterable Hardware Grid */}
        <HardwareExplorer />
      </div>
    </div>
  );
}
