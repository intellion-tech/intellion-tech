"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import {
  NAVIGATION_ROUTES,
  CTA_ROUTE,
  STRATEGIC_PARTNERS,
} from "@/data/siteContent";

export default function Footer() {
  const pathname = usePathname();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo?.({ top: 0, behavior: "smooth" });
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      scrollToTop();
    }
  };

  return (
    <footer className="w-full bg-black border-t border-white/10 text-white relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/10">
          {/* Brand Identity & Mission */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <Link
              href="/"
              onClick={handleHomeClick}
              className="group flex items-center gap-3 select-none cursor-pointer"
              aria-label="Intellion Tech Homepage"
            >
              <div className="relative size-10 shrink-0">
                <Image
                  src="/intellion-emblem.png"
                  alt="Intellion Tech Emblem"
                  width={40}
                  height={40}
                  className="size-full object-contain drop-shadow-[0_0_12px_rgba(163,230,53,0.5)] group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="flex items-center gap-1 font-bold text-2xl tracking-tight leading-none">
                <span className="text-white">Intellion</span>
                <span className="text-lime-400">Tech</span>
              </div>
            </Link>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Turnkey AI, robotics, and physical computing labs for high-performing schools.
            </p>

            <div className="pt-2">
              <Link
                href={CTA_ROUTE.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black font-sans font-bold text-xs uppercase tracking-wider hover:bg-lime-300 shadow-[0_0_18px_rgba(163,230,53,0.35)] hover:shadow-[0_0_24px_rgba(163,230,53,0.55)] transition-all cursor-pointer"
              >
                <span>{CTA_ROUTE.label}</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Quick Page Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-lime-400">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {NAVIGATION_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    onClick={route.href === "/" ? handleHomeClick : undefined}
                    className="text-zinc-400 hover:text-white hover:text-lime-400 transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{route.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={CTA_ROUTE.href}
                  className="text-zinc-400 hover:text-white hover:text-lime-400 transition-colors inline-flex items-center gap-1"
                >
                  <span>{CTA_ROUTE.label}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Strategic Partners */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-lime-400">
              Strategic Partners
            </h3>
            <div className="flex flex-col gap-3">
              {STRATEGIC_PARTNERS.map((partner) => (
                <a
                  key={partner.id}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-3 rounded-xl bg-zinc-950/80 border border-white/[0.08] transition-colors duration-300 hover:border-lime-400/40"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-white group-hover:text-lime-400 transition-colors">
                      {partner.name}
                    </span>
                    <ArrowUpRight className="size-3 text-zinc-500 group-hover:text-lime-400 transition-colors" />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span>{partner.role}</span>
                    <span className="font-mono text-zinc-400">{partner.displayUrl}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-zinc-500 font-sans gap-4">
          <p>© 2026 Intellion Tech. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-xs uppercase tracking-widest text-lime-400 hover:text-lime-300 transition-colors cursor-pointer flex items-center gap-1.5"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
