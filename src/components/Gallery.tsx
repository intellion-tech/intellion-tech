"use client";

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const emptySubscribe = () => () => {};

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "smart-campus-demo-bench",
    src: "/images/gallery/smart-campus-demo-bench.jpg",
    alt: "Intellion Tech hardware demonstration table featuring smart traffic lights and RFID security systems",
    title: "Turnkey Campus Demo Bench",
    category: "Campus Workshops",
    caption: "Active demonstration bench featuring smart city traffic control and RFID security access prototypes.",
    aspectClass: "lg:col-span-2 lg:row-span-2 min-h-[320px] md:min-h-[360px] lg:min-h-[460px]",
  },
  {
    id: "rfid-circuit-top-down",
    src: "/images/gallery/rfid-circuit-top-down.jpg",
    alt: "Top-down view of breadboard circuitry, RC522 RFID scanner, Arduino Uno, servo, and buzzer wiring",
    title: "RFID Circuit Architecture",
    category: "Robotics & Hardware",
    caption: "Top-down view of Arduino Uno, RC522 RFID reader, servo motor gate, and power circuitry.",
    aspectClass: "lg:col-span-1 lg:row-span-2 min-h-[320px] md:min-h-[360px] lg:min-h-[460px]",
  },
  {
    id: "smart-traffic-light-crosswalk",
    src: "/images/gallery/smart-traffic-light-crosswalk.jpg",
    alt: "Smart Traffic Light and Pedestrian Crosswalk system with 7-segment timer and LED sequencing",
    title: "Smart Traffic Control System",
    category: "Computer Vision & AI",
    caption: "Pedestrian crosswalk logic with 4-digit 7-segment countdown timer and automated LED sequence.",
    aspectClass: "lg:col-span-1 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "rfid-access-door-system",
    src: "/images/gallery/rfid-access-door-system.jpg",
    alt: "RFID Smart Security Door system with RC522 module, authentication keyfob, and motorized barrier",
    title: "RFID Smart Security Gate",
    category: "Robotics & Hardware",
    caption: "Card authentication prototype with servo-actuated gate barrier, status LEDs, and alert buzzer.",
    aspectClass: "lg:col-span-1 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "student-hardware-inventor",
    src: "/images/gallery/student-hardware-inventor.jpg",
    alt: "Student showcasing completed embedded systems and traffic control projects at school exhibition",
    title: "Student Inventor Showcase",
    category: "Campus Workshops",
    caption: "Student presenting functional smart city infrastructure and automated security prototypes.",
    aspectClass: "lg:col-span-1 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "school-leadership-collaboration",
    src: "/images/gallery/school-leadership-collaboration.jpg",
    alt: "School leadership and student collaboration with Allied Schools curriculum partnership",
    title: "Institutional Partnership",
    category: "Campus Workshops",
    caption: "School leadership collaboration aligning modular robotics curricula with institutional term schedules.",
    aspectClass: "lg:col-span-2 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "student-stem-showcase",
    src: "/images/gallery/student-stem-showcase.jpg",
    alt: "Student presenting smart security door and traffic light projects",
    title: "Hands-On Engineering",
    category: "Campus Workshops",
    caption: "Student engineer explaining hardware logic, circuit loops, and sensor triggers during campus demo.",
    aspectClass: "lg:col-span-1 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "campus-faculty-mentorship",
    src: "/images/gallery/campus-faculty-mentorship.jpg",
    alt: "Campus workshop demonstration and student robotics showcase",
    title: "",
    category: "",
    caption: "",
    aspectClass: "lg:col-span-2 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "student-embedded-builder",
    src: "/images/gallery/student-embedded-builder.jpg",
    alt: "Student builder standing with assembled microcontroller prototypes",
    title: "Embedded Systems Builder",
    category: "Robotics & Hardware",
    caption: "Young engineering student with completed interactive hardware and embedded automation systems.",
    aspectClass: "lg:col-span-2 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
];

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // GSAP ScrollTrigger Entrance Animation with useGSAP
  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".gallery-card");
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: containerRef }
  );

  // Lightbox navigation handlers
  const handlePrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, [lightboxIndex]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, [lightboxIndex]);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  // Keyboard navigation & body scroll locking for Lightbox Modal
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const currentItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      ref={containerRef}
      className="relative z-20 w-full bg-black text-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-10 border-t border-white/10"
      aria-label="Intellion Tech Photo Gallery"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8 sm:gap-10">
        {/* Section Header: Clean title without repetitive uppercase eyebrow pill or filter pills */}
        <div className="pb-6 sm:pb-8 border-b border-white/[0.08]">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Gallery
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-lg mt-2 leading-relaxed">
            Authentic snapshots of hands-on student engineering, sensor prototyping, and edge AI workshops in school campuses.
          </p>
        </div>

        {/* Mobile Swipeable Reel (< md) */}
        <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-3.5 pb-3 -mx-4 px-4 scrollbar-none">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="gallery-card group relative w-[82vw] sm:w-[360px] shrink-0 snap-center h-[380px] overflow-hidden rounded-2xl bg-zinc-950/80 border border-white/[0.08] active:border-lime-400/50 cursor-pointer shadow-lg shadow-black/60"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 85vw, 400px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                priority={idx === 0}
              />
              {/* Mobile Card Overlay */}
              {item.title ? (
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent flex flex-col justify-end p-5">
                  {item.category && (
                    <span className="text-[10px] uppercase font-mono tracking-wider text-lime-400 font-semibold mb-1">
                      {item.category}
                    </span>
                  )}
                  <h3 className="text-white font-bold text-base tracking-tight leading-snug mb-1">
                    {item.title}
                  </h3>
                  {item.caption && (
                    <p className="text-zinc-300 text-xs line-clamp-2 leading-relaxed">
                      {item.caption}
                    </p>
                  )}
                </div>
              ) : null}
            </div>
          ))}
        </div>
        <div className="flex md:hidden items-center justify-center gap-1.5 text-zinc-500 text-xs font-mono">
          <span>← Swipe to explore gallery →</span>
        </div>

        {/* Tablet & Desktop Asymmetric Editorial Bento Showcase (md: and up) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 auto-rows-[220px] gap-4 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className={cn(
                "gallery-card group relative overflow-hidden rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-lime-400/40 transition-colors duration-300 cursor-pointer shadow-lg shadow-black/40",
                item.aspectClass
              )}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                priority={idx === 0}
              />

              {/* Tactile Hover Overlay */}
              {item.title ? (
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 sm:p-6 pointer-events-none">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {item.category && (
                      <span className="inline-block text-[10px] uppercase font-mono tracking-wider text-lime-400 font-semibold mb-1">
                        {item.category}
                      </span>
                    )}
                    <h3 className="text-white font-bold text-base sm:text-lg tracking-tight leading-snug mb-1">
                      {item.title}
                    </h3>
                    {item.caption && (
                      <p className="text-zinc-300 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </div>
              ) : null}

              {/* Subtle Expander Cue on Hover */}
              <div className="absolute top-3.5 right-3.5 size-7 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-white">
                <Maximize2 className="size-3.5 text-lime-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal via Portal */}
      {isMounted &&
        lightboxIndex !== null &&
        currentItem &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${currentItem.title} full image viewer`}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 md:p-8 animate-in fade-in duration-200"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between w-full max-w-6xl mx-auto pb-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3">
                {currentItem.category ? (
                  <span className="font-mono text-xs uppercase tracking-widest text-lime-400 px-2.5 py-1 rounded-md bg-lime-400/10 border border-lime-400/20">
                    {currentItem.category}
                  </span>
                ) : null}
                <span className="font-mono text-xs text-zinc-400">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(GALLERY_ITEMS.length).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="size-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Main Stage with High-Res Image & Side Nav */}
            <div className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 overflow-hidden">
              {/* Previous Image Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-2 sm:left-4 z-10 size-11 sm:size-12 rounded-full border border-white/15 bg-black/70 hover:bg-black/90 backdrop-blur-md text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-lg"
                aria-label="Previous image"
              >
                <ChevronLeft className="size-6 text-white" />
              </button>

              {/* High-Res Image Display */}
              <div className="relative w-full h-full max-h-[70vh] flex items-center justify-center">
                <Image
                  src={currentItem.src}
                  alt={currentItem.alt}
                  fill
                  sizes="90vw"
                  className="object-contain drop-shadow-[0_0_40px_rgba(0,0,0,0.8)]"
                  priority
                />
              </div>

              {/* Next Image Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-2 sm:right-4 z-10 size-11 sm:size-12 rounded-full border border-white/15 bg-black/70 hover:bg-black/90 backdrop-blur-md text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-lg"
                aria-label="Next image"
              >
                <ChevronRight className="size-6 text-white" />
              </button>
            </div>

            {/* Bottom Caption Bar */}
            {currentItem.title || currentItem.caption ? (
              <div className="w-full max-w-6xl mx-auto pt-3 border-t border-white/10 shrink-0 text-center sm:text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  {currentItem.title && (
                    <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                      {currentItem.title}
                    </h3>
                  )}
                  {currentItem.caption && (
                    <p className="text-zinc-400 text-xs sm:text-sm mt-0.5">
                      {currentItem.caption}
                    </p>
                  )}
                </div>
                <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline">
                  ESC to close • Arrows to navigate
                </span>
              </div>
            ) : null}
          </div>,
          document.body
        )}
    </section>
  );
}
