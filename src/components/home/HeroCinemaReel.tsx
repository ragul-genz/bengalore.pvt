"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";

export interface ProjectReelItem {
  id: string;
  title: string;
  image: string;
}

export const AUTHENTIC_PROJECT_REELS: ProjectReelItem[] = [
  {
    id: "uas-datacenter-inaug",
    title: "Turnkey Modular Data Centre Inauguration — UAS Raichur",
    image: "/clients/photos/uas-raichur-datacenter-inauguration.jpg",
  },
  {
    id: "uas-server-farm",
    title: "High-Density Server Enclosure & Rack Array — UAS Raichur",
    image: "/clients/photos/uas-raichur-server-farm.jpg",
  },
  {
    id: "uas-noc",
    title: "Centralized NOC Telemetry & Monitoring — UAS Raichur",
    image: "/clients/photos/uas-raichur-noc-monitoring.jpg",
  },
  {
    id: "uas-patch",
    title: "Certified Patch Panel Matrix & Rack Dressing — UAS Raichur",
    image: "/clients/photos/uas-raichur-patch-panels.jpg",
  },
  {
    id: "naac-solar-rooftop",
    title: "220 kWp Rooftop Solar Photovoltaic Power Plant — NAAC",
    image: "/clients/photos/naac-solar-rooftop.jpg",
  },
  {
    id: "naac-solar-leadership",
    title: "Institutional Rooftop Solar Commissioning — NAAC",
    image: "/clients/photos/naac-solar-leadership.jpg",
  },
  {
    id: "naac-solar-inverter",
    title: "Solar Inverter Array & Grid Synchronization — NAAC",
    image: "/clients/photos/naac-solar-inverter.jpg",
  },
  {
    id: "tumkur-auditorium",
    title: "Smart Auditorium LED Wall & Acoustics — Tumkur University",
    image: "/clients/photos/tumkur-auditorium.jpg",
  },
  {
    id: "tumkur-lab",
    title: "High-Speed Academic Computing Lab — Tumkur University",
    image: "/clients/photos/tumkur-computer-lab.jpg",
  },
  {
    id: "tumkur-inauguration",
    title: "Institutional Project Inauguration — Tumkur University",
    image: "/clients/photos/tumkur-inauguration.jpg",
  },
  {
    id: "sjbit-fiber",
    title: "14-Building Inter-Campus Optical Fiber Ring — SJBIT",
    image: "/clients/photos/sjbit-campus-fiber-handover.jpg",
  },
  {
    id: "igich-campus",
    title: "Hospital Campus Networking & Digital Infrastructure — IGICH",
    image: "/clients/photos/igich-hospital-campus.jpg",
  },
  {
    id: "command-room",
    title: "Enterprise Multi-Display Video Wall & Security Command",
    image: "/services/cctv-command-center.jpg",
  },
  {
    id: "kannadotsava-flagoff",
    title: "Kannadotsava Marathon — Vidhana Soudha Bengaluru",
    image: "/events/kannadotsava/hero-vidhana-soudha.jpg",
  },
  {
    id: "kannadotsava-stage",
    title: "Kannadotsava Marathon — Inauguration & Community",
    image: "/events/kannadotsava/marathon-inauguration-2026.jpg",
  },
  {
    id: "manufacturer-forum",
    title: "South India OEM & Enterprise Technology Summit",
    image: "/events/manufacturer-forum/forum-07-stage-wide.jpg",
  },
];

interface HeroCinemaReelProps {
  currentIndex: number;
}

export function HeroCinemaReel({ currentIndex }: HeroCinemaReelProps) {
  const safeIndex = currentIndex % AUTHENTIC_PROJECT_REELS.length;
  const currentProject = AUTHENTIC_PROJECT_REELS[safeIndex];
  const isEven = safeIndex % 2 === 0;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none bg-[#050B14]">
      {/* Smoothly Moving & Crossfading Real-Photo Background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentProject.id}
          initial={{
            opacity: 0,
            scale: 1.05,
            x: isEven ? "-1.5%" : "1.5%",
          }}
          animate={{
            opacity: 1,
            scale: 1.08,
            x: isEven ? "1.5%" : "-1.5%",
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            opacity: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 4.5, ease: "linear" },
            x: { duration: 4.5, ease: "linear" },
          }}
          className="absolute inset-0 w-full h-full will-change-transform pointer-events-none"
        >
          <Image
            src={currentProject.image}
            alt={currentProject.title}
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[center_22%]"
          />
        </motion.div>
      </AnimatePresence>

      {/* Balanced Editorial Vignette for Crisp Front Typography Readability */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B14]/82 via-[#071324]/60 to-[#0B1F3A]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#050B14]/45 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050B14]/70 to-transparent" />
      </div>
    </div>
  );
}
