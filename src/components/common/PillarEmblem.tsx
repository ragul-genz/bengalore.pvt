"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Layers,
  FolderKanban,
  Award,
  Headphones,
  Building2,
} from "lucide-react";

export type PillarTheme = "services" | "projects" | "clients" | "contact" | "about";

interface PillarEmblemProps {
  theme: PillarTheme;
  badgeText: string;
}

const THEME_CONFIG: Record<
  PillarTheme,
  {
    Icon: React.ComponentType<{ className?: string }>;
    accentBg: string;
    ringColor: string;
  }
> = {
  services: {
    Icon: Layers,
    accentBg: "from-[#DC2626] to-[#991B1B]",
    ringColor: "border-[#DC2626]/40",
  },
  projects: {
    Icon: FolderKanban,
    accentBg: "from-[#2563EB] to-[#1E3A8A]",
    ringColor: "border-[#2563EB]/40",
  },
  clients: {
    Icon: Award,
    accentBg: "from-[#F59E0B] to-[#B45309]",
    ringColor: "border-[#F59E0B]/40",
  },
  contact: {
    Icon: Headphones,
    accentBg: "from-[#DC2626] to-[#1E3A8A]",
    ringColor: "border-white/25",
  },
  about: {
    Icon: Building2,
    accentBg: "from-[#2563EB] to-[#DC2626]",
    ringColor: "border-[#2563EB]/40",
  },
};

export function PillarEmblem({ theme, badgeText }: PillarEmblemProps) {
  const { Icon, accentBg, ringColor } = THEME_CONFIG[theme];

  return (
    <div className="relative z-10 flex flex-col items-center justify-center my-auto py-3 select-none pointer-events-none">
      {/* Rotating Orbital Rings */}
      <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className={`absolute inset-0 rounded-full border border-dashed ${ringColor}`}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute inset-3 rounded-full border border-white/15"
        />

        {/* Floating Central Medallion */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${accentBg} shadow-2xl border border-white/25 flex items-center justify-center`}
        >
          <Icon className="w-8 h-8 sm:w-9 sm:h-9 text-white drop-shadow-md" />
        </motion.div>
      </div>

      {/* Crisp Micro-Status Pill */}
      <span className="mt-3 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-slate-200">
        {badgeText}
      </span>
    </div>
  );
}
