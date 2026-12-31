"use client";

import React, { useState } from "react";
import Image from "next/image";

export interface ProjectReelItem {
  id: string;
  title: string;
  image: string;
  hideOverlay?: boolean;
  isPowerElectricalSplit?: boolean;
}

export const AUTHENTIC_PROJECT_REELS: ProjectReelItem[] = [
  {
    id: "datacenter-corridor-hd",
    title: "High-Density Modular Data Centre Corridor — New Link Technologies",
    image: "/projects/datacenter-corridor-hd.png",
  },
  {
    id: "slide2-networking-wifi-cctv",
    title: "Networking, Wi-Fi & CCTV Solutions",
    image: "/hero/slide2-networking-wifi-cctv.jpg",
    hideOverlay: true,
  },
  {
    id: "command-av-operations",
    title: "24/7 Command & AV — Surveillance & NOC Operations",
    image: "/services/cctv-command-center.jpg",
  },
  {
    id: "slide4-digital-connectivity",
    title: "Digital Connectivity & Enterprise Mobility",
    image: "/hero/slide4-digital-connectivity.jpg",
    hideOverlay: true,
  },
  {
    id: "slide5-smart-interior-av",
    title: "Smart Interior Fit-Out & Acoustic Design",
    image: "/hero/slide5-smart-interior-av.jpg",
    hideOverlay: true,
  },
  {
    id: "slide6-power-electrical",
    title: "POWER & ELECTRICAL — Substation & Switchgear Infrastructure",
    image: "/projects/substation-transformer-yard.png",
    isPowerElectricalSplit: true,
  },
  {
    id: "hero-boardroom",
    title: "Executive Smart Boardroom & 4K Video Conferencing Suite",
    image: "/hero/hero-boardroom-hd.jpg",
  },
  {
    id: "hero-solar-rooftop",
    title: "220 kWp Rooftop Solar Photovoltaic Power Plant — Bengaluru",
    image: "/projects/projects-solar-rooftop-hd.jpg",
  },
];

export function HeroCinemaReel() {
  const [isPaused, setIsPaused] = useState(false);
  const slides = [...AUTHENTIC_PROJECT_REELS, ...AUTHENTIC_PROJECT_REELS];

  return (
    <div
      className="w-full overflow-hidden select-none cursor-pointer"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onMouseDown={() => setIsPaused(true)}
      onMouseUp={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div
        className="animate-hero-marquee flex gap-3 sm:gap-4 px-2"
        style={{ animationPlayState: isPaused ? "paused" : "running" }}
      >
        {slides.map((project, index) => (
          <div
            key={`${project.id}-${index}`}
            className="relative w-[90vw] sm:w-[68vw] md:w-[48vw] lg:w-[44vw] aspect-16/9 shrink-0 rounded-2xl overflow-hidden border border-white/15 bg-[#050B14] shadow-xl"
          >
            {project.isPowerElectricalSplit ? (
              <div className="w-full h-full bg-[#060D1A] p-2 sm:p-3 flex flex-col justify-between gap-1.5 sm:gap-2">
                {/* Crisp High-Contrast Header */}
                <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#0E1E38] border border-sky-400/25 shrink-0">
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base md:text-lg font-extrabold font-heading tracking-wide text-white leading-tight">
                      POWER &amp; ELECTRICAL
                    </p>
                    <p className="text-[10px] sm:text-xs text-sky-200 font-normal leading-tight truncate">
                      Substation infrastructure and precision electrical distribution
                    </p>
                  </div>
                </div>

                {/* Two Clean Split Cards: Sharp Photo Top + Dedicated High-Contrast Readable Text Panel Bottom */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 flex-1 min-h-0">
                  <div className="flex flex-col rounded-xl overflow-hidden border border-white/20 bg-[#0B172B]">
                    <div className="relative flex-1 min-h-0 w-full overflow-hidden">
                      <Image
                        src="/projects/substation-hv-cable-termination.jpg"
                        alt="High-Voltage Substation & Power Cable Termination"
                        fill
                        priority={index < 3}
                        quality={100}
                        sizes="(max-width: 640px) 45vw, 22vw"
                        className="object-cover object-center"
                      />
                      <div className="absolute top-1.5 left-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-[#060D1A]/85 border border-sky-400/35 text-sky-200 text-[9px] sm:text-[10px] font-semibold">
                          Power &amp; Electrical
                        </span>
                      </div>
                    </div>
                    <div className="p-2 sm:p-2.5 bg-[#091528] border-t border-white/15 shrink-0 space-y-0.5">
                      <p className="text-[11px] sm:text-xs md:text-sm font-extrabold font-heading text-white leading-snug line-clamp-2">
                        High-Voltage Substation &amp; Power Cable Termination
                      </p>
                      <p className="hidden sm:block text-[10px] md:text-[11px] text-slate-200 leading-snug line-clamp-2">
                        Heavy-duty armored HV/LV power cable terminations and outdoor substation switchgear.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col rounded-xl overflow-hidden border border-white/20 bg-[#0B172B]">
                    <div className="relative flex-1 min-h-0 w-full overflow-hidden">
                      <Image
                        src="/projects/electrical-distribution-panel.jpg"
                        alt="Precision Electrical Distribution & Switchgear Panel"
                        fill
                        priority={index < 3}
                        quality={100}
                        sizes="(max-width: 640px) 45vw, 22vw"
                        className="object-cover object-center"
                      />
                      <div className="absolute top-1.5 left-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-[#060D1A]/85 border border-sky-400/35 text-sky-200 text-[9px] sm:text-[10px] font-semibold">
                          Power &amp; Electrical
                        </span>
                      </div>
                    </div>
                    <div className="p-2 sm:p-2.5 bg-[#091528] border-t border-white/15 shrink-0 space-y-0.5">
                      <p className="text-[11px] sm:text-xs md:text-sm font-extrabold font-heading text-white leading-snug line-clamp-2">
                        Precision Electrical Distribution &amp; Switchgear Panel
                      </p>
                      <p className="hidden sm:block text-[10px] md:text-[11px] text-slate-200 leading-snug line-clamp-2">
                        Neatly dressed industrial MCB/MCCB distribution board with structured phase wiring.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clean Readable Bottom Footer */}
                <p className="text-[9px] sm:text-[11px] font-mono font-semibold tracking-wider text-sky-300 px-1 shrink-0">
                  POWER SYSTEMS &nbsp;|&nbsp; SWITCHGEAR &nbsp;|&nbsp; CABLE TERMINATION
                </p>
              </div>
            ) : (
              <>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority={index < 3}
                  quality={100}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 48vw, 44vw"
                  className="object-cover object-center"
                />
                {!project.hideOverlay && (
                  <>
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050B14]/90 via-[#0B1F3A]/45 to-transparent pointer-events-none" />

                    <div className="absolute bottom-3 left-4 right-4 z-10 pointer-events-none">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#DC2626] via-[#E11D48] to-[#2563EB] text-white text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider mb-1 shadow-md">
                        New Link Technologies Bangalore Pvt. Ltd.
                      </span>
                      <p className="text-xs sm:text-base font-bold font-heading text-white leading-snug drop-shadow-md line-clamp-1">
                        {project.title}
                      </p>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
