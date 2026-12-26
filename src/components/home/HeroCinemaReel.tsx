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
  Award,
  Building2,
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
    id: "uas-datacenter-inaug",
    badge: "MODULAR DATA CENTRE",
    category: "Data Centre Infrastructure",
    title: "Turnkey Modular Data Centre Inauguration",
    client: "University of Agricultural Sciences (UAS), Raichur",
    location: "Raichur, Karnataka",
    metrics: "Tier-3 Standard • Turnkey Commissioning",
    image: "/clients/photos/uas-raichur-datacenter-inauguration.jpg",
    icon: Server,
    accentColor: "#2563EB",
  },
  {
    id: "uas-server-farm",
    badge: "ENTERPRISE COMPUTING",
    category: "Data Centre Infrastructure",
    title: "High-Density Server Enclosure & Rack Array",
    client: "University of Agricultural Sciences (UAS), Raichur",
    location: "Raichur, Karnataka",
    metrics: "Hot/Cold Aisle Containment • Redundant Power",
    image: "/clients/photos/uas-raichur-server-farm.jpg",
    icon: Server,
    accentColor: "#2563EB",
  },
  {
    id: "uas-noc",
    badge: "NOC MONITORING",
    category: "Network Operations Centre",
    title: "Centralized NOC Telemetry & Infrastructure Monitoring",
    client: "University of Agricultural Sciences (UAS), Raichur",
    location: "Raichur, Karnataka",
    metrics: "24/7 Real-Time Monitoring • Unified Operations",
    image: "/clients/photos/uas-raichur-noc-monitoring.jpg",
    icon: Monitor,
    accentColor: "#3B82F6",
  },
  {
    id: "uas-patch",
    badge: "STRUCTURED CABLING",
    category: "Structured Network Infrastructure",
    title: "Certified Patch Panel Matrix & Rack Dressing",
    client: "University of Agricultural Sciences (UAS), Raichur",
    location: "Raichur, Karnataka",
    metrics: "Zero-Downtime Dressing • Certified Fiber & Cat6A",
    image: "/clients/photos/uas-raichur-patch-panels.jpg",
    icon: Cpu,
    accentColor: "#3B82F6",
  },
  {
    id: "naac-solar-rooftop",
    badge: "220 kWp SOLAR PLANT",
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
    id: "naac-solar-leadership",
    badge: "SOLAR EPC HANDOVER",
    category: "Renewable Clean Energy",
    title: "Institutional Rooftop Solar Commissioning & Handover",
    client: "NAAC (Executed through ITI Limited)",
    location: "Nagarbhavi, Bengaluru",
    metrics: "Grid-Synchronized Clean Energy • MNRE Compliant",
    image: "/clients/photos/naac-solar-leadership.jpg",
    icon: Sun,
    accentColor: "#10B981",
  },
  {
    id: "naac-solar-inverter",
    badge: "SOLAR GRID SYNC",
    category: "Power & Inverter Engineering",
    title: "Solar Inverter Array & Grid Synchronization Room",
    client: "NAAC (Executed through ITI Limited)",
    location: "Nagarbhavi, Bengaluru",
    metrics: "High-Efficiency String Inverters • Protection Panels",
    image: "/clients/photos/naac-solar-inverter.jpg",
    icon: Sun,
    accentColor: "#10B981",
  },
  {
    id: "tumkur-auditorium",
    badge: "SMART AUDITORIUM & AV",
    category: "Audio-Visual & Acoustic Engineering",
    title: "University Auditorium LED Wall, Acoustics & Conference Suite",
    client: "Tumkur University",
    location: "Tumakuru, Karnataka",
    metrics: "Acoustic Wall Paneling • Integrated Digital AV",
    image: "/clients/photos/tumkur-auditorium.jpg",
    icon: Tv,
    accentColor: "#DC2626",
  },
  {
    id: "tumkur-lab",
    badge: "SMART COMPUTER LAB",
    category: "Academic IT Infrastructure",
    title: "High-Speed Academic Computing & Workstation Lab",
    client: "Tumkur University",
    location: "Tumakuru, Karnataka",
    metrics: "Enterprise Workstations • Managed Campus LAN",
    image: "/clients/photos/tumkur-computer-lab.jpg",
    icon: Monitor,
    accentColor: "#2563EB",
  },
  {
    id: "tumkur-inauguration",
    badge: "INSTITUTIONAL DELIVERY",
    category: "Turnkey Campus Deployment",
    title: "Institutional Project Inauguration & Leadership Handover",
    client: "Tumkur University",
    location: "Tumakuru, Karnataka",
    metrics: "On-Schedule Turnkey Delivery • ISO 9001:2015",
    image: "/clients/photos/tumkur-inauguration.jpg",
    icon: Building2,
    accentColor: "#DC2626",
  },
  {
    id: "sjbit-fiber",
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
    id: "igich-campus",
    badge: "HEALTHCARE IT CAMPUS",
    category: "Healthcare Infrastructure",
    title: "Hospital Campus Networking & Digital Infrastructure",
    client: "Indira Gandhi Institute of Child Health (IGICH)",
    location: "Bengaluru, Karnataka",
    metrics: "Mission-Critical Healthcare Connectivity",
    image: "/clients/photos/igich-hospital-campus.jpg",
    icon: Building2,
    accentColor: "#2563EB",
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
  {
    id: "kannadotsava-flagoff",
    badge: "KANNADOTSAVA MARATHON",
    category: "Community & Civic Initiatives",
    title: "Vidhana Soudha Heritage Run & Flag-Off",
    client: "Kannadotsava Marathon • Bengaluru",
    location: "Vidhana Soudha, Bengaluru",
    metrics: "Supported by New Link Technologies Bangalore Pvt. Ltd.",
    image: "/events/kannadotsava/hero-vidhana-soudha.jpg",
    icon: Award,
    accentColor: "#DC2626",
  },
  {
    id: "kannadotsava-stage",
    badge: "KANNADOTSAVA 2026",
    category: "Community & Civic Initiatives",
    title: "Marathon Inauguration & Community Celebration",
    client: "Kannadotsava Marathon • Bengaluru",
    location: "Bengaluru, Karnataka",
    metrics: "Empowering Health, Culture & Community Spirit",
    image: "/events/kannadotsava/marathon-inauguration-2026.jpg",
    icon: Award,
    accentColor: "#DC2626",
  },
  {
    id: "manufacturer-forum",
    badge: "MANUFACTURER FORUM",
    category: "Industry & OEM Summits",
    title: "South India OEM & Enterprise Technology Summit",
    client: "Industry & Partner Conclave",
    location: "Bengaluru, Karnataka",
    metrics: "Strategic OEM Collaboration & Enterprise Showcase",
    image: "/events/manufacturer-forum/forum-07-stage-wide.jpg",
    icon: Award,
    accentColor: "#F59E0B",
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
  const safeIndex = currentIndex % AUTHENTIC_PROJECT_REELS.length;
  const currentProject = AUTHENTIC_PROJECT_REELS[safeIndex];
  const CurrentIcon = currentProject.icon;
  const progressPct = Math.round(((safeIndex + 1) / AUTHENTIC_PROJECT_REELS.length) * 100);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none bg-[#050B14]">
      {/* CINEMASCOPE LETTERBOX BARS (ON CINEMA MODE) */}
      <motion.div
        initial={false}
        animate={{ height: isCinemaMode ? 48 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 right-0 bg-black z-40 pointer-events-none border-b border-white/10"
      />
      <motion.div
        initial={false}
        animate={{ height: isCinemaMode ? 56 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 right-0 bg-black z-40 pointer-events-none border-t border-white/10"
      >
        {isCinemaMode && !showFinale && (
          <div className="w-full h-1 bg-white/10">
            <motion.div
              className="h-full bg-[#DC2626]"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </div>
        )}
      </motion.div>

      {/* 1. Crisp High-Definition Real-Photo Background Showreel (Zero-Crop in Cinema Mode) */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentProject.id}
          initial={{ opacity: 0, scale: 1.0 }}
          animate={{
            opacity: 1,
            scale: isCinemaMode ? 1.01 : isRapidMontage ? 1.02 : 1.03,
          }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{
            opacity: { duration: isRapidMontage ? 0.25 : 0.65, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: isCinemaMode ? 3.5 : 7.0, ease: "linear" },
          }}
          className="absolute inset-0 w-full h-full will-change-transform pointer-events-none"
        >
          {isCinemaMode ? (
            <>
              <Image
                src={currentProject.image}
                alt=""
                fill
                aria-hidden="true"
                sizes="100vw"
                className="object-cover object-center blur-2xl scale-110 opacity-35"
              />
              <Image
                src={currentProject.image}
                alt={currentProject.title}
                fill
                priority
                quality={95}
                sizes="100vw"
                className="object-contain object-center px-2 py-14 sm:px-8 sm:py-16"
              />
            </>
          ) : (
            <Image
              src={currentProject.image}
              alt={currentProject.title}
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-[center_22%]"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* 2. Clean Vignette (Light & crisp in Cinema Mode so photos stay bright and sharp!) */}
      <motion.div
        animate={{
          opacity: isCinemaMode ? 0.22 : isRapidMontage ? 0.4 : 0.72,
        }}
        transition={{ duration: 0.45 }}
        className="absolute inset-0 pointer-events-none transition-opacity"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B14]/90 via-[#071324]/70 to-[#0B1F3A]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#050B14]/45 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050B14]/75 to-transparent" />
      </motion.div>

      {/* 3. Broadcast Lower-Third Overlay during Cinema Video Playback */}
      <AnimatePresence>
        {isCinemaMode && !showFinale && (
          <motion.div
            key={`lower-third-${currentProject.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-20 left-4 right-4 sm:left-10 sm:right-auto sm:max-w-xl z-40 pointer-events-none"
          >
            <div className="rounded-2xl bg-[#050B14]/85 backdrop-blur-md border border-white/15 p-4 sm:p-5 shadow-2xl space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DC2626] text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  <CurrentIcon className="w-3 h-3" />
                  <span>{currentProject.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-300">
                  <MapPin className="w-3 h-3 text-blue-400" />
                  <span>{currentProject.location}</span>
                </span>
                <span className="ml-auto text-[10px] font-mono text-slate-400">
                  {safeIndex + 1} / {AUTHENTIC_PROJECT_REELS.length}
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
            transition={{ duration: 0.4 }}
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
