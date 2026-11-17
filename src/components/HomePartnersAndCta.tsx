"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { STRATEGIC_PARTNERS } from "@/data/siteContent";
import { ArrowUpRight, ShieldCheck, ArrowRight } from "lucide-react";

export default function HomePartnersAndCta() {
  return (
    <section className="relative z-20 w-full bg-black text-white py-16 sm:py-20 px-4 sm:px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col gap-14 sm:gap-16">
        {/* Strategic Partners Strip */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-white/10">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-lime-400 mb-2">
                Industry Partnerships
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                Backed By <span className="text-lime-400">Engineering Leaders</span>
              </h2>
            </div>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-md leading-relaxed">
              Verified hardware equipment, industry-standard curricula, and student competition sponsorships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mt-8">
            {STRATEGIC_PARTNERS.map((partner) => (
              <a
                key={partner.id}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-2xl border border-white/10 bg-zinc-950/70 p-6 sm:p-7 hover:border-lime-400/40 hover:bg-zinc-900/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 font-sans text-xs">
                      <ShieldCheck className="size-3.5 text-lime-400" />
                      <span>{partner.role}</span>
                    </span>
                    <span className="size-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-lime-400 group-hover:border-lime-400/30 transition-all">
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>

                  {/* Partner Logo */}
                  <div className="h-24 w-full rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-center p-4 mb-5 group-hover:border-lime-400/20 transition-all">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} Logo`}
                      width={partner.id === "pie-technologies" ? 220 : 160}
                      height={70}
                      className="max-h-12 w-auto object-contain filter transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                  <span className="font-bold text-white group-hover:text-lime-300 transition-colors">
                    {partner.name}
                  </span>
                  <span className="font-mono text-zinc-400">{partner.displayUrl}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Clean Bottom Banner CTA Linking to /partner */}
        <div className="relative rounded-3xl border border-lime-400/30 bg-gradient-to-b from-zinc-900/80 via-zinc-950 to-black p-8 sm:p-12 md:p-14 overflow-hidden text-center shadow-[0_0_40px_rgba(163,230,53,0.1)]">
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-[500px] h-[250px] bg-lime-400/[0.06] blur-[100px] rounded-full" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-lime-400/30 bg-lime-400/10 text-lime-400 text-xs font-mono uppercase tracking-widest mb-4">
              <span>Next Step for School Leadership</span>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
              Ready to Deploy Real <span className="text-lime-400">AI &amp; Robotics</span> on Campus?
            </h3>

            <p className="text-zinc-400 text-xs sm:text-sm md:text-base leading-relaxed mb-8 max-w-xl">
              We provide equipment, certified instructors, and curriculum. Schedule a private demonstration for your board.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/partner"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[48px] rounded-full bg-lime-400 text-black font-sans font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-lime-300 transition-all shadow-[0_0_24px_rgba(163,230,53,0.35)] hover:shadow-[0_0_35px_rgba(163,230,53,0.55)] cursor-pointer"
              >
                <span>Book a Campus Demo</span>
                <ArrowUpRight className="size-4" />
              </Link>

              <Link
                href="/programs"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full border border-white/20 bg-black/40 hover:bg-white/10 text-white font-sans font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="size-4 text-lime-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

