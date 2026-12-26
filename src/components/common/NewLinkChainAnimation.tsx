"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";

interface NewLinkChainAnimationProps {
  variant?: "loader" | "finale";
  subtitle?: string;
}

const LEFT_LETTERS = [
  { char: "N", initialX: -120, initialY: -18, initialRotate: -14 },
  { char: "e", initialX: -85, initialY: 16, initialRotate: 10 },
  { char: "w", initialX: -50, initialY: -12, initialRotate: -8 },
];

const RIGHT_LETTERS = [
  { char: "L", initialX: 50, initialY: -14, initialRotate: 10 },
  { char: "i", initialX: 85, initialY: 16, initialRotate: -12 },
  { char: "n", initialX: 115, initialY: -16, initialRotate: 8 },
  { char: "k", initialX: 145, initialY: 14, initialRotate: 14 },
];

export function NewLinkChainAnimation({
  variant = "loader",
  subtitle = "Connecting Values • Bengaluru",
}: NewLinkChainAnimationProps) {
  const isFinale = variant === "finale";

  return (
    <div className="relative flex flex-col items-center justify-center text-center select-none px-4">
      <div
        aria-hidden="true"
        className="absolute w-80 sm:w-[440px] h-44 rounded-full bg-blue-500/20 blur-3xl pointer-events-none"
      />

      {/* White Brand Capsule */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative px-6 py-5 sm:px-10 sm:py-7 rounded-3xl bg-white shadow-2xl border border-white/80 overflow-hidden min-w-[310px] sm:min-w-[440px] min-h-[120px] sm:min-h-[144px] flex items-center justify-center"
      >
        {/* Stage 1 & 2: Scattered Individual Letters -> Chain Grabs & Pulls Together */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: isFinale ? 2.15 : 1.75, duration: 0.35 }}
          className="relative flex items-center justify-center w-full"
        >
          {/* Long Metallic Chain Sweeping Across to Grab All Letters */}
          <motion.div
            initial={{ scaleX: 2.8, opacity: 0 }}
            animate={{ scaleX: [2.8, 2.2, 1], opacity: [0, 1, 1] }}
            transition={{
              duration: 1.25,
              times: [0, 0.35, 1],
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-0 flex items-center justify-center pointer-events-none z-0"
          >
            <svg
              width="280"
              height="26"
              viewBox="0 0 280 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="w-56 sm:w-72 h-auto opacity-85"
            >
              <defs>
                <linearGradient id="chainSteelLong" x1="0" y1="0" x2="280" y2="26" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="50%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
              </defs>
              {[10, 44, 78, 112, 146, 180, 214, 248].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y="6"
                  width="24"
                  height="14"
                  rx="7"
                  stroke="url(#chainSteelLong)"
                  strokeWidth="3"
                />
              ))}
            </svg>
          </motion.div>

          {/* Left Individual Letters: N - e - w */}
          <div className="relative z-10 flex items-baseline">
            {LEFT_LETTERS.map((item, i) => (
              <motion.span
                key={item.char}
                initial={{
                  x: item.initialX,
                  y: item.initialY,
                  rotate: item.initialRotate,
                  opacity: 0.25,
                }}
                animate={{
                  x: [item.initialX, item.initialX * 0.85, 0],
                  y: [item.initialY, item.initialY * 0.5, 0],
                  rotate: [item.initialRotate, item.initialRotate * 0.4, 0],
                  opacity: [0.35, 1, 1],
                }}
                transition={{
                  duration: 1.25,
                  times: [0, 0.35, 1],
                  delay: 0.1 + i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block text-4xl sm:text-5xl font-black font-serif tracking-tight text-[#0A1172]"
              >
                {item.char}
              </motion.span>
            ))}
          </div>

          {/* Center Locking Chain Link */}
          <motion.div
            initial={{ scale: 1.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mx-0.5 sm:mx-1 flex items-center justify-center"
          >
            <svg
              width="52"
              height="28"
              viewBox="0 0 64 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="w-10 sm:w-12 h-auto drop-shadow-md"
            >
              <defs>
                <linearGradient id="steelCenter" x1="0" y1="0" x2="64" y2="32" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E293B" />
                  <stop offset="50%" stopColor="#F1F5F9" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id="goldCenter" x1="16" y1="4" x2="48" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#B45309" />
                  <stop offset="50%" stopColor="#FEF08A" />
                  <stop offset="100%" stopColor="#92400E" />
                </linearGradient>
              </defs>
              <rect x="4" y="7" width="26" height="18" rx="9" stroke="url(#steelCenter)" strokeWidth="4.5" transform="rotate(-12 17 16)" />
              <rect x="19" y="8" width="26" height="16" rx="8" stroke="url(#goldCenter)" strokeWidth="4" />
              <rect x="34" y="7" width="26" height="18" rx="9" stroke="url(#steelCenter)" strokeWidth="4.5" transform="rotate(-12 47 16)" />
            </svg>
          </motion.div>

          {/* Right Individual Letters: L - i - n - k */}
          <div className="relative z-10 flex items-baseline">
            {RIGHT_LETTERS.map((item, i) => (
              <motion.span
                key={item.char}
                initial={{
                  x: item.initialX,
                  y: item.initialY,
                  rotate: item.initialRotate,
                  opacity: 0.25,
                }}
                animate={{
                  x: [item.initialX, item.initialX * 0.85, 0],
                  y: [item.initialY, item.initialY * 0.5, 0],
                  rotate: [item.initialRotate, item.initialRotate * 0.4, 0],
                  opacity: [0.35, 1, 1],
                }}
                transition={{
                  duration: 1.25,
                  times: [0, 0.35, 1],
                  delay: 0.1 + i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block text-4xl sm:text-5xl font-black font-serif tracking-tight text-[#E11D24]"
              >
                {item.char}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Stage 3: Full Authentic Logo Lockup Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: isFinale ? 2.0 : 1.6,
            duration: 0.45,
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
            className="h-16 sm:h-22 w-auto object-contain"
          />
        </motion.div>
      </motion.div>

      {/* Company Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: isFinale ? 1.8 : 0.6, duration: 0.4 }}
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
