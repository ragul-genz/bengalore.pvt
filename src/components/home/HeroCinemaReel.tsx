"use client";

import React from "react";
import Image from "next/image";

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
  const slides = [...AUTHENTIC_PROJECT_REELS, ...AUTHENTIC_PROJECT_REELS];

  return (
    <div className="w-full overflow-hidden select-none">
      <div className="animate-hero-marquee flex gap-3 sm:gap-4 px-2">
        {slides.map((project, index) => (
          <div
            key={`${project.id}-${index}`}
            className="relative w-[90vw] sm:w-[68vw] md:w-[48vw] lg:w-[44vw] aspect-16/9 shrink-0 rounded-2xl overflow-hidden border border-white/15 bg-[#050B14] shadow-xl"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority={index < 3}
              quality={100}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 48vw, 44vw"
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
        ))}
      </div>
    </div>
  );
}
