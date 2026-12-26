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
    id: "hero-datacenter-hd",
    title: "Modular Data Centre Server Corridor — New Link Technologies",
    image: "/hero/server-datacenter-hero-hd.png",
  },
  {
    id: "datacenter-blue-aisle",
    title: "High-Density Optical & Structured Patching Aisle",
    image: "/projects/datacenter-blue-patch-aisle.jpg",
  },
  {
    id: "rooftop-solar-sunset",
    title: "220 kWp Clean Rooftop Solar Photovoltaic Plant",
    image: "/projects/rooftop-solar-pv-sunset.jpg",
  },
  {
    id: "auditorium-360-led",
    title: "Turnkey Smart Auditorium & 360° LED Stage Integration",
    image: "/projects/auditorium-360-led-stage.jpg",
  },
  {
    id: "brocade-core-racks",
    title: "Enterprise Core Switching & Optical Fiber Backbone",
    image: "/projects/brocade-core-switching-racks.jpg",
  },
  {
    id: "command-room",
    title: "Enterprise Multi-Display Video Wall & Security Command",
    image: "/services/cctv-command-center.jpg",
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
    id: "tumkur-auditorium",
    title: "Smart Auditorium LED Wall & Acoustics — Tumkur University",
    image: "/clients/photos/tumkur-auditorium.jpg",
  },
  {
    id: "corporate-convention-led",
    title: "Large-Format Corporate Convention & AV Integration",
    image: "/projects/corporate-convention-led-wall.jpg",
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
    <div
      className="relative w-full h-[260px] sm:h-[420px] md:h-[520px] lg:h-[600px] overflow-hidden select-none bg-[#050B14]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Horizontal Sliding Full-Width Banner Track */}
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
              quality={95}
              sizes="100vw"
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
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center border border-white/20 backdrop-blur-sm transition-all cursor-pointer shadow-lg"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Right Arrow Button */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center border border-white/20 backdrop-blur-sm transition-all cursor-pointer shadow-lg"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Bottom Indicator Pills */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-black/35 backdrop-blur-sm">
        {AUTHENTIC_PROJECT_REELS.map((project, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-6 sm:w-7 bg-white"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
