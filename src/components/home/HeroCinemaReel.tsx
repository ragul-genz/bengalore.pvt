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
  const slides = [...AUTHENTIC_PROJECT_REELS, ...AUTHENTIC_PROJECT_REELS];

  return (
    <div className="w-full overflow-hidden select-none">
      <div className="animate-hero-marquee flex gap-4 sm:gap-6 px-2 sm:px-3">
        {slides.map((project, index) => (
          <div
            key={`${project.id}-${index}`}
            className="relative w-[88vw] sm:w-[70vw] lg:w-[58vw] aspect-16/10 shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority={index < 3}
              quality={95}
              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 70vw, 58vw"
              className="object-cover object-[center_20%]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
