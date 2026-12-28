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
    id: "datacenter-corridor-hd",
    title: "High-Density Modular Data Centre Corridor — New Link Technologies",
    image: "/projects/datacenter-corridor-hd.png",
  },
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
    <div
      className="relative w-full h-[300px] sm:h-[440px] md:h-[520px] lg:h-[560px] overflow-hidden select-none bg-[#050B14]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Horizontal Sliding Full-Bleed Banner Track */}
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
              sizes="100vw"
              className="object-cover object-[center_20%]"
            />
            {/* Top & Bottom Edge Gradients for Clean Navbar & Caption Contrast */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050B14]/65 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050B14]/85 via-[#050B14]/35 to-transparent pointer-events-none" />

            {/* Crisp Bottom-Left Project Caption */}
            <div className="absolute bottom-10 sm:bottom-12 left-4 sm:left-10 right-16 z-10 max-w-2xl pointer-events-none">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#DC2626] text-white text-[10px] font-mono font-bold uppercase tracking-wider mb-1.5 shadow-md">
                New Link Technologies Bangalore Pvt. Ltd.
              </span>
              <p className="text-sm sm:text-xl md:text-2xl font-bold font-heading text-white leading-snug drop-shadow-lg line-clamp-1">
                {project.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Left Arrow Button */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center border border-white/25 backdrop-blur-sm transition-all cursor-pointer shadow-lg"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Right Arrow Button */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center border border-white/25 backdrop-blur-sm transition-all cursor-pointer shadow-lg"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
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
  );
}
