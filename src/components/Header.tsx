"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { useScroll } from "@/components/ui/use-scroll";
import { X } from "lucide-react";
import { NAVIGATION_ROUTES, CTA_ROUTE } from "@/data/siteContent";

const emptySubscribe = () => () => {};

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const scrolled = useScroll(10);

  // Client hydration check without synchronous setState in effect (React 19 compliant)
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Handle Escape key to close mobile drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const isRouteActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.documentElement.scrollTo?.({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 ease-out",
          scrolled && !open
            ? "bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/50"
            : "bg-black/70 lg:bg-transparent border-b border-white/5 lg:border-transparent backdrop-blur-md lg:backdrop-blur-none",
        )}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <nav
            className={cn(
              "flex w-full items-center justify-between transition-all duration-300",
              scrolled ? "h-14 sm:h-16 lg:h-16" : "h-14 sm:h-16 lg:h-20",
            )}
          >
            {/* Left Brand Identity */}
            <Link
              href="/"
              onClick={handleHomeClick}
              className="group flex items-center gap-2 sm:gap-3 select-none cursor-pointer py-1 shrink-0"
              aria-label="Intellion Tech Homepage"
            >
              <div className="relative flex items-center justify-center size-8 sm:size-9 md:size-10 shrink-0">
                <Image
                  src="/intellion-emblem.png"
                  alt="Intellion Tech Emblem"
                  width={48}
                  height={48}
                  className="size-full object-contain drop-shadow-[0_0_14px_rgba(163,230,53,0.5)] group-hover:scale-105 transition-transform duration-300"
                  priority
                />
              </div>
              <div className="flex items-center gap-1 font-bold text-lg sm:text-xl md:text-2xl tracking-tight leading-none">
                <span className="text-white group-hover:text-zinc-200 transition-colors">
                  Intellion
                </span>
                <span className="text-lime-400 group-hover:text-lime-300 transition-colors">
                  Tech
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links & CTA */}
            <div className="hidden items-center gap-0.5 xl:gap-1.5 lg:flex">
              {NAVIGATION_ROUTES.map((route) => {
                const active = isRouteActive(route.href);
                return (
                  <Link
                    key={route.href}
                    href={route.href}
                    onClick={(e) => {
                      if (route.href === "/" && pathname === "/") {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        document.documentElement.scrollTo?.({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className={cn(
                      "relative whitespace-nowrap text-xs xl:text-sm font-sans font-medium tracking-normal px-2.5 xl:px-3.5 py-2 rounded-full transition-colors cursor-pointer",
                      active
                        ? "text-lime-400 font-semibold after:absolute after:bottom-0.5 after:left-2.5 xl:after:left-3.5 after:right-2.5 xl:after:right-3.5 after:h-[2px] after:bg-lime-400 after:rounded-full after:shadow-[0_0_8px_rgba(163,230,53,0.8)]"
                        : "text-zinc-300 hover:text-white hover:bg-white/5",
                    )}
                  >
                    {route.label}
                  </Link>
                );
              })}

              <Button
                size="sm"
                asChild
                className="ml-2 xl:ml-3 whitespace-nowrap bg-lime-400 text-black hover:bg-lime-300 font-sans text-xs xl:text-sm font-bold uppercase tracking-wider px-4 xl:px-5 py-2.5 rounded-full shadow-[0_0_18px_rgba(163,230,53,0.35)] hover:shadow-[0_0_24px_rgba(163,230,53,0.55)] transition-all cursor-pointer"
              >
                <Link href={CTA_ROUTE.href}>{CTA_ROUTE.label}</Link>
              </Button>
            </div>

            {/* Mobile & Tablet Actions: Responsive Partner CTA + Hamburger Menu */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href={CTA_ROUTE.href}
                onClick={() => setOpen(false)}
                className="px-3 sm:px-3.5 py-1.5 rounded-full bg-lime-400 text-black font-sans font-bold text-xs uppercase tracking-wider shadow-[0_0_12px_rgba(163,230,53,0.3)] active:bg-lime-300 transition-all cursor-pointer shrink-0"
              >
                <span>Partner</span>
                <span className="hidden min-[380px]:inline"> With Us</span>
              </Link>

              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex items-center justify-center size-9 sm:size-10 rounded-xl border border-white/15 bg-zinc-950/80 hover:bg-zinc-900 active:scale-95 text-white cursor-pointer transition-all shrink-0"
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={open}
              >
                <MenuToggleIcon open={open} className="size-5 text-white" duration={300} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer via Portal */}
      {mounted &&
        open &&
        createPortal(
          <div className="fixed inset-0 z-[9999] bg-black/98 backdrop-blur-2xl flex flex-col justify-between p-6 overflow-y-auto lg:hidden">
            {/* Top Row with Logo & Close Button */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <Link
                href="/"
                onClick={handleHomeClick}
                className="flex items-center gap-2.5 cursor-pointer"
              >
                <div className="relative size-8 shrink-0">
                  <Image
                    src="/intellion-emblem.png"
                    alt="Intellion Tech Emblem"
                    width={32}
                    height={32}
                    className="size-full object-contain drop-shadow-[0_0_12px_rgba(163,230,53,0.5)]"
                  />
                </div>
                <div className="flex items-center gap-1 font-bold text-xl tracking-tight">
                  <span className="text-white">Intellion</span>
                  <span className="text-lime-400">Tech</span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="size-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white active:scale-95 transition-all cursor-pointer"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Menu Links with Active Highlight */}
            <div className="flex flex-col gap-3 py-6">
              {NAVIGATION_ROUTES.map((route) => {
                const active = isRouteActive(route.href);
                return (
                  <Link
                    key={route.href}
                    href={route.href}
                    onClick={(e) => {
                      setOpen(false);
                      if (route.href === "/" && pathname === "/") {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        document.documentElement.scrollTo?.({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className={cn(
                      "flex items-center justify-between text-lg font-sans font-semibold tracking-wide py-3.5 px-4 rounded-2xl border transition-colors cursor-pointer",
                      active
                        ? "bg-lime-400/10 border-lime-400/50 text-lime-400"
                        : "bg-white/[0.03] border-white/10 text-zinc-100 active:text-lime-400",
                    )}
                  >
                    <span>{route.label}</span>
                    <span className="text-zinc-400 text-sm">→</span>
                  </Link>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col gap-4 pt-6 border-t border-white/10">
              <Link
                href={CTA_ROUTE.href}
                onClick={() => setOpen(false)}
                className="w-full text-center bg-lime-400 text-black active:bg-lime-300 font-sans font-bold text-sm uppercase tracking-wider py-4 rounded-full shadow-[0_0_20px_rgba(163,230,53,0.35)] cursor-pointer block"
              >
                {CTA_ROUTE.label}
              </Link>

              <div className="flex items-center justify-between text-xs text-zinc-400 pt-1 px-1 font-mono">
                <span>K-12 AI &amp; ROBOTICS</span>
                <span>© 2026 Intellion Tech</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
