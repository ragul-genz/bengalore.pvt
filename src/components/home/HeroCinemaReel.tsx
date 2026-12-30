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
    id: "hero-structured-cabling",
    title: "High-Density Optical & Structured Patching Aisle",
    image: "/hero/hero-structured-cabling-hd.jpg",
  },
  {
    id: "hero-solar-rooftop",
    title: "220 kWp Rooftop Solar Photovoltaic Power Plant — Bengaluru",
    image: "/projects/projects-solar-rooftop-hd.jpg",
  },
  {
    id: "hero-network-core",
    title: "10Gbps Campus Optical Fiber & Core Switching Matrix",
    image: "/hero/hero-network-core-hd.jpg",
  },
  {
    id: "command-room",
    title: "Enterprise Multi-Display Video Wall & Security Command",
    image: "/services/cctv-command-center.jpg",
  },
  {
    id: "hero-substation",
    title: "11kV/33kV Electrical Substation & HV/LV Switchgear Yard",
    image: "/hero/hero-substation-hd.jpg",
  },
  {
    id: "hero-auditorium",
    title: "Smart University Auditorium LED Wall & Acoustic Engineering",
    image: "/hero/hero-auditorium-hd.jpg",
  },
  {
    id: "hero-boardroom",
    title: "Executive Smart Boardroom & 4K Video Conferencing Suite",
    image: "/hero/hero-boardroom-hd.jpg",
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
      className="relative w-full max-w-[1440px] mx-auto px-3 sm:px-6 overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Exact 16:9 Uncropped Horizontal Sliding Track (1-up mobile, 2-up desktop) */}
      <div className="relative overflow-hidden rounded-2xl [--slide-step:100%] md:[--slide-step:50%]">
        <div
          className="flex transition-transform duration-700 ease-out will-change-transform"
          style={{ transform: `translateX(calc(-${currentIndex} * var(--slide-step)))` }}
        >
          {[...AUTHENTIC_PROJECT_REELS, AUTHENTIC_PROJECT_REELS[0]].map((project, index) => (
            <div
              key={`${project.id}-${index}`}
              className="w-full md:w-1/2 shrink-0 px-1.5"
            >
              <div className="relative w-full aspect-16/9 rounded-2xl overflow-hidden border border-white/15 bg-[#050B14] shadow-xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority={index < 2}
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center saturate-[1.1] contrast-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050B14]/90 via-[#0B1F3A]/45 to-transparent pointer-events-none" />

                <div className="absolute bottom-3 left-4 right-4 z-10 pointer-events-none">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#DC2626] via-[#E11D48] to-[#2563EB] text-white text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider mb-1 shadow-md">
                    New Link Technologies Bangalore Pvt. Ltd.
                  </span>
                  <p className="text-xs sm:text-base font-bold font-heading text-white leading-snug drop-shadow-md line-clamp-1">
                    {project.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-black/85 text-white flex items-center justify-center border border-white/25 backdrop-blur-sm transition-all cursor-pointer shadow-lg"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-black/85 text-white flex items-center justify-center border border-white/25 backdrop-blur-sm transition-all cursor-pointer shadow-lg"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Indicator Pills */}
      <div className="mt-2.5 flex items-center justify-center gap-1.5">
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
                  ? "w-6 sm:w-7 bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#DC2626]"
                  : "w-1.5 sm:w-2 bg-white/40 hover:bg-white/80"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
