"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ProjectReelItem {
  id: string;
  title: string;
  image: string;
}

export const AUTHENTIC_PROJECT_REELS: ProjectReelItem[] = [
  {
    id: "datacenter-blue-aisle",
    title: "High-Density Optical & Structured Patching Aisle",
    image: "/projects/datacenter-blue-patch-aisle.jpg",
  },
  {
    id: "naac-solar-rooftop",
    title: "220 kWp Rooftop Solar Photovoltaic Power Plant — NAAC",
    image: "/clients/photos/naac-solar-rooftop.jpg",
  },
  {
    id: "uas-server-farm",
    title: "High-Density Server Enclosure & Rack Array — UAS Raichur",
    image: "/clients/photos/uas-raichur-server-farm.jpg",
  },
  {
    id: "command-room",
    title: "Enterprise Multi-Display Video Wall & Security Command",
    image: "/services/cctv-command-center.jpg",
  },
  {
    id: "tumkur-auditorium",
    title: "Smart Auditorium LED Wall & Acoustics — Tumkur University",
    image: "/clients/photos/tumkur-auditorium.jpg",
  },
  {
    id: "uas-patch-panels",
    title: "Certified Optical & Copper Patch Cabling — UAS Raichur",
    image: "/clients/photos/uas-raichur-patch-panels.jpg",
  },
  {
    id: "naac-solar-inverter",
    title: "Grid-Tied Solar Inverter Station — NAAC",
    image: "/clients/photos/naac-solar-inverter.jpg",
  },
  {
    id: "tumkur-lab",
    title: "High-Density University Computing Laboratory — Tumkur University",
    image: "/clients/photos/tumkur-computer-lab.jpg",
  },
];

export function HeroCinemaReel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = AUTHENTIC_PROJECT_REELS.length;

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 4500);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6">
      <div
        className="relative w-full h-[210px] sm:h-[320px] md:h-[360px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden select-none bg-[#050B14] border border-white/15 shadow-2xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Horizontal Sliding Compact Banner Track */}
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out will-change-transform"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {AUTHENTIC_PROJECT_REELS.map((project, index) => (
            <div
              key={project.id}
              className="relative w-full h-full shrink-0"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority={index === 0}
                quality={100}
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover object-[center_20%]"
              />
            </div>
          ))}
        </div>

        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center border border-white/25 backdrop-blur-sm transition-all cursor-pointer shadow-lg"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center border border-white/25 backdrop-blur-sm transition-all cursor-pointer shadow-lg"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Bottom Indicator Pills */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm">
          {AUTHENTIC_PROJECT_REELS.map((project, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-5 sm:w-6 bg-white"
                    : "w-1.5 sm:w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
