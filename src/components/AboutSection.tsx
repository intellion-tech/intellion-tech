"use client";

import React, { useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ABOUT_MISSION,
  LEADERSHIP_TEAM,
  ADVISOR_TEAM,
  LEGAL_TEAM,
  type LeadershipMember,
} from "@/data/siteContent";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Portrait card with 4:5 container, architectural monogram fallback for
 * missing local portrait files, and subtle hover framing.
 */
function LeaderCard({
  member,
  headingLevel: CardHeading = "h3",
}: {
  member: LeadershipMember;
  headingLevel?: "h3" | "h4";
}) {
  const [imageStatus, setImageStatus] = useState<"loading" | "loaded" | "error">("loading");

  const handleImageRef = useCallback((node: HTMLImageElement | null) => {
    if (!node || !node.complete) return;
    setImageStatus(node.naturalWidth > 0 ? "loaded" : "error");
  }, []);

  return (
    <article className="about-leader-card group rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-lime-400/40 transition-colors duration-300 p-3.5 sm:p-4 flex flex-col">
      {/* 4:5 Portrait Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-black border border-white/[0.06]">
        {/* Architectural Fallback Placeholder */}
        <div
          aria-hidden={imageStatus === "loaded"}
          className="absolute inset-0 z-0 flex items-center justify-center bg-zinc-950"
        >
          <div className="absolute inset-0 bg-tech-grid opacity-45" />

          {/* Corner Calibration Marks */}
          <span className="absolute top-3.5 left-3.5 size-3 border-t border-l border-white/20" />
          <span className="absolute top-3.5 right-3.5 size-3 border-t border-r border-white/20" />
          <span className="absolute bottom-3.5 left-3.5 size-3 border-b border-l border-white/20" />
          <span className="absolute bottom-3.5 right-3.5 size-3 border-b border-r border-white/20" />

          {/* Monogram Seal */}
          <div className="relative flex size-20 sm:size-24 items-center justify-center rounded-full border border-white/10 bg-black/80 group-hover:border-lime-400/35 transition-colors duration-300">
            <span className="font-mono text-xl sm:text-2xl font-semibold tracking-widest text-zinc-400 group-hover:text-lime-400 transition-colors duration-300">
              {member.initials}
            </span>
          </div>
        </div>

        {/* Local Portrait Photo (/images/team/...) */}
        {imageStatus !== "error" && (
          <Image
            ref={handleImageRef}
            src={member.image}
            alt={`${member.name} — ${member.role}`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 380px"
            className={`relative z-10 object-cover object-top transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.03] ${
              imageStatus === "loaded" ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageStatus("loaded")}
            onError={() => setImageStatus("error")}
          />
        )}
      </div>

      {/* Minimalist Typography Layout */}
      <div className="pt-4 pb-1 px-1 flex flex-col">
        <CardHeading className="text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-lime-300 transition-colors duration-300">
          {member.name}
        </CardHeading>
        <p className="font-mono text-xs text-lime-400 mt-0.5">
          {member.role}
        </p>
        <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mt-3 pt-3 border-t border-white/[0.06]">
          {member.bio}
        </p>
      </div>
    </article>
  );
}

interface AboutSectionProps {
  isStandalone?: boolean;
}

export default function AboutSection({ isStandalone = false }: AboutSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const governanceRef = useRef<HTMLDivElement | null>(null);
  const HeadingTag = isStandalone ? "h1" : "h2";
  const SectionHeadingTag = isStandalone ? "h2" : "h3";
  const SubHeadingTag = isStandalone ? "h3" : "h4";

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const revealGroup = (
        selector: string,
        trigger: Element | null,
        start: string,
        useScrollTrigger = true
      ) => {
        const targets = gsap.utils.toArray<HTMLElement>(selector, containerRef.current ?? undefined);
        if (!targets.length) return;

        gsap.fromTo(
          targets,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            ...(useScrollTrigger && trigger
              ? {
                  scrollTrigger: {
                    trigger,
                    start,
                    once: true,
                    toggleActions: "play none none none",
                  },
                }
              : {}),
          }
        );
      };

      revealGroup(
        ".about-header-reveal, .about-leader-rail, .about-leader-card",
        containerRef.current,
        "top 82%",
        !isStandalone
      );
      revealGroup(".about-governance-reveal", governanceRef.current, "top 86%");
    },
    { scope: containerRef, dependencies: [isStandalone] }
  );

  return (
    <section
      id="about"
      ref={containerRef}
      aria-labelledby="about-heading"
      className={`relative z-20 w-full bg-black text-white scroll-mt-16 ${
        isStandalone
          ? "py-0 px-0 border-t-0"
          : "py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-10 border-t border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* 1. Section Header & Mission */}
        <div className="about-header-reveal grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 pb-8 sm:pb-12 border-b border-white/[0.08] items-end">
          <div className="lg:col-span-5">
            <HeadingTag
              id="about-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.08]"
            >
              About Us
            </HeadingTag>
          </div>
          <div className="lg:col-span-7">
            <p className="text-zinc-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
              {ABOUT_MISSION}
            </p>
          </div>
        </div>

        {/* 2. Leadership (Primary Grid) */}
        <div className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="about-leader-rail lg:col-span-4">
            <SectionHeadingTag className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Leadership
            </SectionHeadingTag>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mt-2 max-w-xs">
              The founders guiding school partnerships, technical engineering, and campus lab operations.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {LEADERSHIP_TEAM.map((member) => (
              <LeaderCard key={member.id} member={member} headingLevel={SubHeadingTag} />
            ))}
          </div>
        </div>

        {/* Understated Horizontal Divider */}
        <div className="border-t border-white/[0.08]" />

        {/* 3. Advisory & Legal (Secondary Tier) */}
        <div
          ref={governanceRef}
          className="pt-10 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          <div className="about-governance-reveal lg:col-span-4">
            <SectionHeadingTag className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Advisory &amp; Legal
            </SectionHeadingTag>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mt-2 max-w-xs">
              Institutional counsel and legal governance supporting school partnerships.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
            {[
              { title: "Advisor", members: ADVISOR_TEAM },
              { title: "Legal Team", members: LEGAL_TEAM },
            ].map((group) => (
              <div key={group.title} className="about-governance-reveal flex flex-col">
                <div className="pb-3 mb-4 border-b border-white/[0.08]">
                  <SubHeadingTag className="font-mono text-xs uppercase tracking-widest text-lime-400">
                    {group.title}
                  </SubHeadingTag>
                </div>
                <ul className="divide-y divide-white/[0.06]">
                  {group.members.map((person) => (
                    <li
                      key={person.name}
                      className="py-3 first:pt-0 last:pb-0 text-base sm:text-lg font-semibold tracking-tight text-white"
                    >
                      {person.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
