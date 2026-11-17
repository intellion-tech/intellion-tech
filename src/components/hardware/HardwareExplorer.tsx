"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HARDWARE_LAB_ITEMS } from "@/data/siteContent";
import {
  Cpu,
  Radio,
  Eye,
  Activity,
  CircuitBoard,
  Code2,
  Sliders,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const CATEGORIES = [
  "All",
  "Microcontrollers",
  "Sensors",
  "AI & Vision",
  "Software",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

const HARDWARE_ENHANCED = [
  {
    ...HARDWARE_LAB_ITEMS[0], // Arduino Uno
    filterCat: "Microcontrollers",
    icon: Cpu,
    tag: "ATmega328P",
  },
  {
    ...HARDWARE_LAB_ITEMS[1], // ESP32
    filterCat: "Microcontrollers",
    icon: Radio,
    tag: "240MHz Dual-Core",
  },
  {
    ...HARDWARE_LAB_ITEMS[2], // OpenCV
    filterCat: "AI & Vision",
    icon: Eye,
    tag: "Vision AI",
  },
  {
    ...HARDWARE_LAB_ITEMS[3], // MicroPython
    filterCat: "Software",
    icon: Code2,
    tag: "Embedded Python",
  },
  {
    ...HARDWARE_LAB_ITEMS[4], // Ultrasonic
    filterCat: "Sensors",
    icon: Activity,
    tag: "Sonar Range",
  },
  {
    ...HARDWARE_LAB_ITEMS[5], // L298N
    filterCat: "Microcontrollers",
    icon: CircuitBoard,
    tag: "H-Bridge Motor",
  },
  {
    ...HARDWARE_LAB_ITEMS[6], // OV7670
    filterCat: "AI & Vision",
    icon: Eye,
    tag: "VGA Vision",
  },
  {
    ...HARDWARE_LAB_ITEMS[7], // Servo SG90
    filterCat: "Sensors",
    icon: Sliders,
    tag: "180° Positional",
  },
  {
    ...HARDWARE_LAB_ITEMS[8], // Breadboard
    filterCat: "Sensors",
    icon: CircuitBoard,
    tag: "830 Tie-Points",
  },
  {
    ...HARDWARE_LAB_ITEMS[9], // IR Tracker
    filterCat: "Sensors",
    icon: Activity,
    tag: "IR Reflective",
  },
  {
    ...HARDWARE_LAB_ITEMS[10], // Arduino IDE
    filterCat: "Software",
    icon: Code2,
    tag: "C++ Compiler",
  },
  {
    ...HARDWARE_LAB_ITEMS[11], // 16x2 LCD
    filterCat: "Microcontrollers",
    icon: Sliders,
    tag: "I2C Protocol",
  },
];

const TICKER_ITEMS = [
  "Arduino Uno R3",
  "ESP32 Dual-Core",
  "OpenCV 4.x Vision",
  "MicroPython Runtime",
  "HC-SR04 Ultrasonic",
  "L298N Dual H-Bridge",
  "OV7670 Camera Module",
  "SG90 Micro Servos",
  "830-Point Breadboards",
  "TCRT5000 IR Trackers",
  "Arduino IDE 2.x",
  "16x2 I2C LCD",
];

export default function HardwareExplorer() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredItems = HARDWARE_ENHANCED.filter((item) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Microcontrollers") {
      return item.category === "Microcontrollers" || item.filterCat === "Microcontrollers";
    }
    if (activeCategory === "Sensors") {
      return item.category === "Sensors" || item.filterCat === "Sensors";
    }
    if (activeCategory === "AI & Vision") {
      return item.category === "AI & Vision" || item.filterCat === "AI & Vision";
    }
    if (activeCategory === "Software") {
      return item.filterCat === "Software" || item.id === "micropython" || item.id === "arduino-ide" || item.id === "opencv";
    }
    return true;
  });

  return (
    <div className="w-full flex flex-col gap-12 sm:gap-14">
      {/* 1. Marquee Hardware Ticker */}
      <div className="w-full overflow-hidden border-y border-white/10 bg-zinc-950/60 py-3 relative">
        <div className="flex gap-8 whitespace-nowrap animate-marquee">
          {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs font-mono text-zinc-400">
              <span className="size-1.5 rounded-full bg-lime-400" />
              <span className="text-white font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Filter Pills Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  isActive
                    ? "bg-lime-400 text-black font-bold shadow-[0_0_15px_rgba(163,230,53,0.3)]"
                    : "bg-zinc-950 border border-white/10 text-zinc-400 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="text-xs font-mono text-zinc-500">
          Showing <span className="text-lime-400 font-bold">{filteredItems.length}</span> lab components
        </div>
      </div>

      {/* 3. Filterable Hardware Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="group relative rounded-2xl border border-white/10 bg-zinc-950/70 p-6 hover:border-lime-400/40 hover:bg-zinc-900/60 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Top Bar: Icon + Category Badge */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="size-10 rounded-xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lime-400">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-[10px] text-lime-400 bg-lime-400/10 border border-lime-400/20 px-2.5 py-0.5 rounded-full">
                    {item.tag}
                  </span>
                </div>

                {/* Title & 1-Line Technical Spec */}
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-lime-300 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                  {item.spec}
                </p>
              </div>

              {/* Card Footer: Verified Badge */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-zinc-500">
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <CheckCircle2 className="size-3.5 text-lime-400" />
                  <span>Lab Grade Verified</span>
                </span>
                <span className="font-mono text-[10px] text-zinc-600">{item.category}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Bottom CTA Banner */}
      <div className="rounded-3xl border border-lime-400/30 bg-gradient-to-b from-zinc-950 via-zinc-900/60 to-black p-8 sm:p-12 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
            Request Complete Lab Bill of Materials (BOM)
          </h3>
          <p className="text-zinc-400 text-xs sm:text-sm mb-6 leading-relaxed">
            Get an exact hardware list, workbench layout specs, and safety guidelines for your campus.
          </p>
          <Link
            href="/partner"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-lime-400 text-black font-sans font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-lime-300 shadow-[0_0_24px_rgba(163,230,53,0.35)] transition-all cursor-pointer"
          >
            <span>Request Lab Inventory Spec</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

