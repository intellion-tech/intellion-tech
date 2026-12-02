import type { Metadata } from "next";
import Link from "next/link";
import AboutSection from "@/components/AboutSection";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Leadership & Governance | Intellion Tech",
  description:
    "Learn about Intellion Tech's mission to bring hands-on AI, robotics, Arduino, and computer vision laboratories directly to schools, led by founders Muhammad Abdullah and Muhammad Tayyab.",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white pt-24 sm:pt-28 pb-20 px-4 sm:px-6 md:px-10">
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-16 sm:gap-20">
        {/* Bespoke About Us Section (Mission, Leadership, Advisory & Legal) */}
        <AboutSection isStandalone />

        {/* Clean Bottom CTA Banner */}
        <div className="rounded-3xl bg-zinc-950/90 border border-white/[0.08] hover:border-lime-400/30 transition-colors duration-300 p-8 sm:p-12 text-center">
          <div className="max-w-xl mx-auto flex flex-col items-center">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
              Bring Practical AI &amp; Robotics to Your Campus
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mb-6 leading-relaxed">
              Schedule an on-campus hardware demonstration with our leadership and engineering team.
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
