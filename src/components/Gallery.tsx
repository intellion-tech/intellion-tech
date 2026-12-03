"use client";

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const subscribeViewport = (callback: () => void) => {
  const mq = window.matchMedia("(min-width: 768px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const getViewportSnapshot = (): "mobile" | "desktop" =>
  window.matchMedia("(min-width: 768px)").matches ? "desktop" : "mobile";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "smart-campus-demo-bench",
    src: "/images/gallery/smart-campus-demo-bench.jpg",
    alt: "Intellion Tech hardware demonstration table featuring smart traffic lights and RFID security systems",
    aspectClass: "lg:col-span-2 lg:row-span-2 min-h-[320px] md:min-h-[360px] lg:min-h-[460px]",
  },
  {
    id: "rfid-circuit-top-down",
    src: "/images/gallery/rfid-circuit-top-down.jpg",
    alt: "Top-down view of breadboard circuitry, RC522 RFID scanner, Arduino Uno, servo, and buzzer wiring",
    aspectClass: "lg:col-span-1 lg:row-span-2 min-h-[320px] md:min-h-[360px] lg:min-h-[460px]",
  },
  {
    id: "smart-traffic-light-crosswalk",
    src: "/images/gallery/smart-traffic-light-crosswalk.jpg",
    alt: "Smart Traffic Light and Pedestrian Crosswalk system with 7-segment timer and LED sequencing",
    aspectClass: "lg:col-span-1 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "rfid-access-door-system",
    src: "/images/gallery/rfid-access-door-system.jpg",
    alt: "RFID Smart Security Door system with RC522 module, authentication keyfob, and motorized barrier",
    aspectClass: "lg:col-span-1 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "student-hardware-inventor",
    src: "/images/gallery/student-hardware-inventor.jpg",
    alt: "Student showcasing completed embedded systems and traffic control projects at school exhibition",
    aspectClass: "lg:col-span-1 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "school-leadership-collaboration",
    src: "/images/gallery/school-leadership-collaboration.jpg",
    alt: "School leadership and student collaboration with Allied Schools curriculum partnership",
    aspectClass: "lg:col-span-2 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "student-stem-showcase",
    src: "/images/gallery/student-stem-showcase.jpg",
    alt: "Student presenting smart security door and traffic light projects",
    aspectClass: "lg:col-span-1 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "campus-faculty-mentorship",
    src: "/images/gallery/campus-faculty-mentorship.jpg",
    alt: "Campus workshop demonstration and student robotics showcase",
    aspectClass: "lg:col-span-2 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
  {
    id: "student-embedded-builder",
    src: "/images/gallery/student-embedded-builder.jpg",
    alt: "Student builder standing with assembled microcontroller prototypes",
    aspectClass: "lg:col-span-2 lg:row-span-1 min-h-[200px] lg:min-h-[220px]",
  },
];

interface GalleryProps {
  isStandalone?: boolean;
}

export default function Gallery({ isStandalone = false }: GalleryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);
  const hasAnimatedRef = useRef(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const viewport = useSyncExternalStore<"mobile" | "desktop" | null>(
    subscribeViewport,
    getViewportSnapshot,
    () => null
  );
  const isMounted = viewport !== null;

  // GSAP ScrollTrigger Entrance Animation scoped via gsap.context() on active cards only
  useEffect(() => {
    if (viewport === null) return;
    const container = containerRef.current;
    if (!container) return;

    if (
      hasAnimatedRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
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
          clearProps: "transform",
          onComplete: () => {
            hasAnimatedRef.current = true;
          },
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
            once: true,
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [viewport]);

  // Lightbox open/close & navigation handlers
  const openLightbox = useCallback(
    (idx: number, triggerEl: HTMLButtonElement) => {
      triggerButtonRef.current = triggerEl;
      setLightboxIndex(idx);
    },
    []
  );

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const isLightboxOpen = lightboxIndex !== null;

  // Move focus into Lightbox on open and restore focus to triggering button on close
  useEffect(() => {
    if (!isLightboxOpen) return;

    const triggerEl = triggerButtonRef.current;
    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (triggerEl && triggerEl.isConnected) {
        triggerEl.focus();
      }
    };
  }, [isLightboxOpen]);

  // Keyboard navigation, focus trap & body scroll locking for Lightbox Modal
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !dialogRef.current.contains(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, handleClose, handlePrev, handleNext]);

  const currentItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      ref={containerRef}
      className={cn(
        "relative z-20 w-full bg-black text-white",
        isStandalone
          ? "py-0 px-0 border-t-0"
          : "py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-10 border-t border-white/10"
      )}
      aria-label="Intellion Tech Photo Gallery"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8 sm:gap-10">
        {/* Section Header (rendered only when embedded on home/landing pages) */}
        {!isStandalone && (
          <div className="pb-6 sm:pb-8 border-b border-white/[0.08]">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Gallery
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-lg mt-2 leading-relaxed">
              Authentic snapshots of hands-on student engineering, sensor prototyping, and edge AI workshops in school campuses.
            </p>
          </div>
        )}

        {/* Mobile Swipeable Reel (< md) */}
        {viewport !== "desktop" && (
          <>
            <div className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-3.5 pb-3 -mx-4 px-4 scrollbar-none">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  aria-label={`View full image: ${item.alt}`}
                  className="gallery-card group relative w-[82vw] sm:w-[360px] shrink-0 snap-center h-[380px] overflow-hidden rounded-2xl bg-zinc-950/80 border border-white/[0.08] active:border-lime-400/50 cursor-pointer shadow-lg shadow-black/60 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 85vw, 400px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    priority={viewport === "mobile" && idx === 0}
                  />
                  {/* Subtle Expander Cue */}
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 size-7 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white"
                  >
                    <Maximize2 className="size-3.5 text-lime-400" />
                  </span>
                </button>
              ))}
            </div>
            <div className="flex md:hidden items-center justify-center gap-1.5 text-zinc-400 text-xs font-mono">
              <span>← Swipe to explore gallery →</span>
            </div>
          </>
        )}

        {/* Tablet & Desktop Asymmetric Editorial Bento Showcase (md: and up) */}
        {viewport !== "mobile" && (
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 auto-rows-[220px] gap-4 sm:gap-5">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={(e) => openLightbox(idx, e.currentTarget)}
                aria-label={`View full image: ${item.alt}`}
                className={cn(
                  "gallery-card group relative overflow-hidden rounded-2xl bg-zinc-950/80 border border-white/[0.08] hover:border-lime-400/40 transition-colors duration-300 cursor-pointer shadow-lg shadow-black/40 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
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

                {/* Subtle Expander Cue on Hover */}
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 size-7 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 text-white"
                >
                  <Maximize2 className="size-3.5 text-lime-400" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Modal via Portal */}
      {isMounted &&
        lightboxIndex !== null &&
        currentItem &&
        createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${currentItem.alt} full image viewer`}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 md:p-8 animate-in fade-in duration-200"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between w-full max-w-6xl mx-auto pb-4 border-b border-white/10 shrink-0">
              <span className="font-mono text-xs text-zinc-400">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(GALLERY_ITEMS.length).padStart(2, "0")}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                className="size-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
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
                className="absolute left-2 sm:left-4 z-10 size-11 sm:size-12 rounded-full border border-white/15 bg-black/70 hover:bg-black/90 backdrop-blur-md text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                aria-label="Previous image"
              >
                <ChevronLeft className="size-6 text-white" />
              </button>

              {/* High-Res Image Display */}
              <div className="relative w-full h-full max-h-[75vh] flex items-center justify-center">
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
                className="absolute right-2 sm:right-4 z-10 size-11 sm:size-12 rounded-full border border-white/15 bg-black/70 hover:bg-black/90 backdrop-blur-md text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400"
                aria-label="Next image"
              >
                <ChevronRight className="size-6 text-white" />
              </button>
            </div>

            {/* Bottom Footer Hint */}
            <div className="w-full max-w-6xl mx-auto pt-3 border-t border-white/10 shrink-0 text-center">
              <span className="text-[11px] font-mono text-zinc-400">
                ESC to close • Arrows or swipe to navigate
              </span>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
