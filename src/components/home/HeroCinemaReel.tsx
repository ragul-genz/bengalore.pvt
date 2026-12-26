"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Server,
  Network,
  Sun,
  Monitor,
  Cpu,
  Volume2,
  Tv,
  MapPin,
} from "lucide-react";
import { NewLinkChainAnimation } from "@/components/common/NewLinkChainAnimation";

export interface ProjectReelItem {
  id: string;
  badge: string;
  category: string;
  title: string;
  client: string;
  location: string;
  metrics: string;
  image: string;
  icon: React.ElementType;
  accentColor: string;
}

export const AUTHENTIC_PROJECT_REELS: ProjectReelItem[] = [
  {
    id: "datacenter",
    badge: "MODULAR DATA CENTRE",
    category: "Data Centre Infrastructure",
    title: "Turnkey Modular Data Centre & Server Enclosure Array",
    client: "University of Agricultural Sciences (UAS), Raichur",
    location: "Raichur, Karnataka",
    metrics: "Tier-3 Standard • Hot/Cold Aisle Containment",
    image: "/clients/photos/uas-raichur-server-farm.jpg",
    icon: Server,
    accentColor: "#2563EB",
  },
  {
    id: "solar",
    badge: "220 kWp SOLAR POWER PLANT",
    category: "Renewable Clean Energy",
    title: "High-Capacity Rooftop Solar Photovoltaic Power Plant",
    client: "NAAC (Executed through ITI Limited)",
    location: "Nagarbhavi, Bengaluru",
    metrics: "220 kWp Capacity • 320,000+ Units Clean Annual Yield",
    image: "/clients/photos/naac-solar-rooftop.jpg",
    icon: Sun,
    accentColor: "#10B981",
  },
  {
    id: "auditorium",
    badge: "SMART AUDITORIUM & AV",
    category: "Audio-Visual & Acoustic Engineering",
    title: "Enterprise Auditorium LED Wall, Acoustics & Conference Suite",
    client: "Tumkur University",
    location: "Tumakuru, Karnataka",
    metrics: "Acoustic Wall Paneling • Integrated Digital AV",
    image: "/clients/photos/tumkur-auditorium.jpg",
    icon: Tv,
    accentColor: "#DC2626",
  },
  {
    id: "campus-fiber",
    badge: "CAMPUS OPTICAL FIBER",
    category: "Campus Networking & Switching",
    title: "14-Building Inter-Campus Optical Fiber Ring Network",
    client: "SJB Institute of Technology (SJBIT)",
    location: "Kengeri, Bengaluru",
    metrics: "14 Buildings Linked • 10Gbps Multi-Core OFC Backbone",
    image: "/clients/photos/sjbit-campus-fiber-handover.jpg",
    icon: Network,
    accentColor: "#60A5FA",
  },
  {
    id: "cabling",
    badge: "STRUCTURED CABLING & NOC",
    category: "Structured Network Infrastructure",
    title: "High-Density Patch Panel Matrix & NOC Monitoring",
    client: "University of Agricultural Sciences (UAS), Raichur",
    location: "Raichur, Karnataka",
    metrics: "Zero-Downtime Dressing • Certified Fiber & Cat6A",
    image: "/clients/photos/uas-raichur-patch-panels.jpg",
    icon: Cpu,
    accentColor: "#3B82F6",
  },
  {
    id: "command-room",
    badge: "COMMAND & CONTROL ROOM",
    category: "Surveillance & Control Matrix",
    title: "Enterprise Multi-Display Video Wall & Security Command",
    client: "Enterprise & Institutional Operations",
    location: "Bengaluru, Karnataka",
    metrics: "24/7 Mission-Critical IP Surveillance & Monitoring",
    image: "/services/cctv-command-center.jpg",
    icon: Monitor,
    accentColor: "#2563EB",
  },
];

interface HeroCinemaReelProps {
  currentIndex: number;
  onSelectIndex?: (index: number) => void;
  isCinemaMode: boolean;
  onCinemaModeChange?: (isCinema: boolean) => void;
  holdProgress: number;
  isRapidMontage?: boolean;
  showFinale?: boolean;
}

export function HeroCinemaReel({
  currentIndex,
  isCinemaMode,
  holdProgress,
  isRapidMontage = false,
  showFinale = false,
}: HeroCinemaReelProps) {
  const currentProject = AUTHENTIC_PROJECT_REELS[currentIndex % AUTHENTIC_PROJECT_REELS.length];
  const CurrentIcon = currentProject.icon;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none bg-[#050B14]">
      {/* CINEMASCOPE 2.39:1 LETTERBOX BARS (ON CINEMA MODE) */}
      <motion.div
        initial={false}
        animate={{ height: isCinemaMode ? 52 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 right-0 bg-black z-40 pointer-events-none border-b border-white/10"
      />
      <motion.div
        initial={false}
        animate={{ height: isCinemaMode ? 60 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 right-0 bg-black z-40 pointer-events-none border-t border-white/10"
      />

      {/* 1. Real-Photo Background Showreel with Smooth Ken Burns Motion */}
      <AnimatePresence mode={isRapidMontage ? "popLayout" : "sync"}>
        <motion.div
          key={`${currentProject.id}-${isRapidMontage ? currentIndex : "ambient"}`}
          initial={
            isRapidMontage
              ? { opacity: 0.25, scale: 1.12, filter: "brightness(1.3) contrast(1.1)" }
              : { opacity: 0, scale: 1.02 }
          }
          animate={{
            opacity: 1,
            scale: isCinemaMode ? 1.08 : isRapidMontage ? 1.04 : 1.06,
            filter: isCinemaMode ? "brightness(1.02) contrast(1.05)" : "brightness(0.95) contrast(1.02)",
          }}
          exit={
            isRapidMontage
              ? { opacity: 0, scale: 1.0 }
              : { opacity: 0, scale: 1.08 }
          }
          transition={{
            opacity: {
              duration: isRapidMontage ? 0.24 : 1.1,
              ease: [0.16, 1, 0.3, 1],
            },
            scale: {
              duration: isRapidMontage ? 0.45 : isCinemaMode ? 5.5 : 8.0,
              ease: isRapidMontage ? "easeOut" : "linear",
            },
          }}
          className="absolute inset-0 w-full h-full will-change-transform pointer-events-none"
        >
          <Image
            src={currentProject.image}
            alt={currentProject.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_25%]"
          />
        </motion.div>
      </AnimatePresence>

      {/* 2. Clean Editorial Vignette */}
      <motion.div
        animate={{
          opacity: isCinemaMode ? 0.35 : isRapidMontage ? 0.45 : 0.78,
        }}
        transition={{ duration: 0.55 }}
        className="absolute inset-0 pointer-events-none transition-opacity"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B14]/92 via-[#071324]/75 to-[#0B1F3A]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#050B14]/60 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050B14]/80 to-transparent" />
      </motion.div>

      {/* 3. Broadcast Lower-Third Overlay during Cinema Video Playback */}
      <AnimatePresence>
        {isCinemaMode && !showFinale && (
          <motion.div
            key={`lower-third-${currentProject.id}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-20 left-4 right-4 sm:left-10 sm:right-auto sm:max-w-xl z-40 pointer-events-none"
          >
            <div className="rounded-2xl bg-[#050B14]/88 backdrop-blur-md border border-white/15 p-4 sm:p-5 shadow-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DC2626] text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  <CurrentIcon className="w-3 h-3" />
                  <span>{currentProject.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-300">
                  <MapPin className="w-3 h-3 text-blue-400" />
                  <span>{currentProject.location}</span>
                </span>
              </div>

              <h3 className="text-base sm:text-xl font-bold font-heading text-white leading-snug">
                {currentProject.title}
              </h3>

              <p className="text-xs sm:text-sm font-semibold text-blue-300">
                {currentProject.client}
              </p>

              <p className="text-[11px] sm:text-xs font-mono text-slate-300">
                {currentProject.metrics}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Chain-Pull "New" + "Link" Video Finale Overlay */}
      <AnimatePresence>
        {showFinale && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 z-40 bg-[#0B1F3A]/95 backdrop-blur-md flex items-center justify-center pointer-events-none"
          >
            <NewLinkChainAnimation
              variant="finale"
              subtitle="Connecting Values • Engineering the Future"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Circular Hold Progress Visual Pulse */}
      {holdProgress > 0 && holdProgress < 100 && (
        <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="relative w-44 h-44 rounded-full border-2 border-dashed border-yellow-300/60 animate-spin" />
          <div className="absolute flex flex-col items-center">
            <Volume2 className="w-6 h-6 text-yellow-300 animate-pulse mb-1" />
            <span className="text-xs font-mono uppercase tracking-widest text-yellow-200 font-bold">
              AUDIO &amp; REEL {holdProgress}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
