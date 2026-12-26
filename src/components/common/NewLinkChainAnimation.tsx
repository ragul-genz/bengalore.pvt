"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

interface NewLinkChainAnimationProps {
  variant?: "loader" | "finale";
  subtitle?: string;
}

export function NewLinkChainAnimation({
  variant = "loader",
  subtitle = "Connecting Values • Bengaluru",
}: NewLinkChainAnimationProps) {
  const isFinale = variant === "finale";

  return (
    <div className="relative flex flex-col items-center justify-center text-center select-none px-4">
      {/* Subtle studio radial glow */}
      <div
        aria-hidden="true"
        className="absolute w-72 sm:w-96 h-40 rounded-full bg-blue-500/15 blur-3xl pointer-events-none"
      />

      {/* White Brand Capsule */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative px-6 py-4 sm:px-9 sm:py-6 rounded-3xl bg-white shadow-2xl border border-white/70 overflow-hidden min-w-[290px] sm:min-w-[400px]"
      >
        {/* Stage 1: Chain-Pull Typography Assembly ("New" + Chain + "Link") */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: isFinale ? 1.55 : 0.95, duration: 0.35 }}
          className="flex items-center justify-center gap-1 sm:gap-2 py-2"
        >
          {/* Left Word: "New" pulled inward */}
          <motion.span
            initial={{ x: -56, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              duration: isFinale ? 0.85 : 0.55,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-4xl sm:text-5xl font-black font-serif tracking-tight text-[#0A1172]"
          >
            New
          </motion.span>

          {/* Center Forged Steel Chain Link pulling both halves together */}
          <motion.div
            initial={{ scaleX: 1.9, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: isFinale ? 0.85 : 0.55,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex items-center justify-center -mx-1 z-10 origin-center"
          >
            <svg
              width="52"
              height="28"
              viewBox="0 0 64 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="w-10 sm:w-12 h-auto drop-shadow-sm"
            >
              <defs>
                <linearGradient id="steelLinkA" x1="0" y1="0" x2="64" y2="32" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="45%" stopColor="#E2E8F0" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id="goldLinkB" x1="16" y1="4" x2="48" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#B45309" />
                  <stop offset="50%" stopColor="#FDE68A" />
                  <stop offset="100%" stopColor="#92400E" />
                </linearGradient>
              </defs>
              {/* Left interlocking link */}
              <rect
                x="4"
                y="7"
                width="26"
                height="18"
                rx="9"
                stroke="url(#steelLinkA)"
                strokeWidth="4.5"
                transform="rotate(-12 17 16)"
              />
              {/* Center gold connector link */}
              <rect
                x="19"
                y="8"
                width="26"
                height="16"
                rx="8"
                stroke="url(#goldLinkB)"
                strokeWidth="4"
              />
              {/* Right interlocking link */}
              <rect
                x="34"
                y="7"
                width="26"
                height="18"
                rx="9"
                stroke="url(#steelLinkA)"
                strokeWidth="4.5"
                transform="rotate(-12 47 16)"
              />
            </svg>
          </motion.div>

          {/* Right Word: "Link" pulled inward */}
          <motion.span
            initial={{ x: 56, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              duration: isFinale ? 0.85 : 0.55,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-4xl sm:text-5xl font-black font-serif tracking-tight text-[#E11D24]"
          >
            Link
          </motion.span>
        </motion.div>

        {/* Stage 2: Authentic Full Logo Lockup Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: isFinale ? 1.45 : 0.85,
            duration: 0.4,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-0 flex items-center justify-center bg-white px-5 py-3"
        >
          <Image
            src="/logo/newlink-logo-v2.png"
            alt="New Link Technologies Bangalore Pvt. Ltd. - Connecting Values"
            width={340}
            height={136}
            priority
            className="h-14 sm:h-20 w-auto object-contain"
          />
        </motion.div>
      </motion.div>

      {/* Company Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: isFinale ? 1.55 : 0.5, duration: 0.4 }}
        className="mt-4 space-y-1 text-center"
      >
        <p className="text-base sm:text-xl font-bold font-heading text-white tracking-wide">
          New Link Technologies Bangalore Pvt. Ltd.
        </p>
        <p className="text-xs font-mono tracking-[0.2em] text-slate-300 uppercase font-semibold">
          {subtitle}
        </p>
      </motion.div>
    </div>
  );
}
