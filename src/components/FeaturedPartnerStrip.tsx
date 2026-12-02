"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FEATURED_PARTNER } from "@/data/siteContent";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FeaturedPartnerStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [imageStatus, setImageStatus] = useState<"loading" | "loaded" | "error">("loading");

  const handleImageRef = useCallback((node: HTMLImageElement | null) => {
    if (!node || !node.complete) return;
    setImageStatus(node.naturalWidth > 0 ? "loaded" : "error");
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const contentEl = contentRef.current;
    if (!sectionEl || !contentEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentEl,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 90%",
            once: true,
            toggleActions: "play none none none",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="featured-partner-label"
      className="relative z-20 w-full bg-black text-white border-y border-white/10 py-6 sm:py-8 px-4 sm:px-6 md:px-10"
    >
      <div
        ref={contentRef}
        className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center gap-5 md:gap-8 lg:gap-10"
      >
        {/* Left: Clean Logo Container with Fallback */}
        <div className="relative h-14 sm:h-16 w-44 sm:w-52 shrink-0 rounded-xl bg-zinc-950/80 border border-white/[0.08] px-4 py-2.5 flex items-center justify-center overflow-hidden">
          <div
            aria-hidden={imageStatus === "loaded"}
            className={cn(
              "flex items-center gap-2.5 transition-opacity duration-300",
              imageStatus === "loaded" ? "opacity-0 pointer-events-none" : "opacity-100",
            )}
          >
            <span className="size-1.5 rounded-full bg-lime-400 shrink-0" />
            <span className="font-sans text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap">
              {FEATURED_PARTNER.name}
            </span>
          </div>

          {imageStatus !== "error" && (
            <div className="absolute inset-2.5">
              <Image
                ref={handleImageRef}
                src={FEATURED_PARTNER.logo}
                alt={`${FEATURED_PARTNER.name} logo`}
                fill
                sizes="(max-width: 640px) 160px, 192px"
                className={cn(
                  "object-contain transition-opacity duration-300",
                  imageStatus === "loaded" ? "opacity-100" : "opacity-0",
                )}
                onLoad={() => setImageStatus("loaded")}
                onError={() => setImageStatus("error")}
              />
            </div>
          )}
        </div>

        {/* Subtle Vertical Hairline on Desktop */}
        <div className="hidden md:block h-11 w-px bg-white/10 shrink-0" aria-hidden="true" />

        {/* Right: Label & Authoritative Copy */}
        <div className="flex flex-col gap-1 min-w-0">
          <span
            id="featured-partner-label"
            className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-lime-400"
          >
            {FEATURED_PARTNER.label}
          </span>
          <p className="font-sans text-sm sm:text-base md:text-[17px] leading-relaxed text-zinc-300 max-w-3xl">
            Partnering with{" "}
            <strong className="font-semibold text-white">{FEATURED_PARTNER.name}</strong>{" "}
            to deliver hands-on AI, robotics, and computer vision lab programs directly to students.
          </p>
        </div>
      </div>
    </section>
  );
}
