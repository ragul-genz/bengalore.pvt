"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Container, CINEMATIC_EASE } from "@/components/common";
import { NewLinkChainAnimation } from "@/components/common/NewLinkChainAnimation";
import { HeroCinemaReel, AUTHENTIC_PROJECT_REELS } from "./HeroCinemaReel";

const ROTATING_HIGHLIGHT_WORDS = [
  {
    word: "DELIVER",
    color: "#E2F13C",
  },
  {
    word: "CONNECT",
    color: "#DC2626",
  },
  {
    word: "EMPOWER",
    color: "#34D399",
  },
  {
    word: "PROTECT",
    color: "#3B82F6",
  },
  {
    word: "SCALE",
    color: "#F59E0B",
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [showIntroLogo, setShowIntroLogo] = useState(true);

  const wordCycleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 1. Initial Brand Logo Reveal Intro Sequence (Chain-Pull Letters -> New Link)
  useEffect(() => {
    const introTimer = setTimeout(() => {
      setShowIntroLogo(false);
    }, 2000);

    return () => clearTimeout(introTimer);
  }, []);

  // 2. Smooth Moving Background Image Carousel (every 3.8s)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % AUTHENTIC_PROJECT_REELS.length);
    }, 3800);

    return () => clearInterval(timer);
  }, []);

  // 3. Kinetic Word Cycle
  useEffect(() => {
    wordCycleTimerRef.current = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_HIGHLIGHT_WORDS.length);
    }, 2400);

    return () => {
      if (wordCycleTimerRef.current) clearInterval(wordCycleTimerRef.current);
    };
  }, []);

  const currentWord = ROTATING_HIGHLIGHT_WORDS[wordIndex];

  return (
    <div className="relative bg-black text-white overflow-hidden min-h-screen">
      {/* BRAND INTRO REVEAL OVERLAY (CHAIN-PULL NEW + LINK) */}
      <AnimatePresence>
        {showIntroLogo && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#0B1F3A] flex flex-col items-center justify-center pointer-events-none select-none"
          >
            <NewLinkChainAnimation variant="loader" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN VIEWPORT HERO SECTION */}
      <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Moving Real-Photo Background */}
        <HeroCinemaReel currentIndex={currentSlide} />

        {/* Front Hero Typography */}
        <Container size="default" className="relative z-20 pointer-events-none">
          <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4 max-w-5xl mx-auto">
            <h1 className="font-heading text-2xl sm:text-5xl md:text-7xl lg:text-[84px] font-black tracking-tight text-white leading-none uppercase select-none drop-shadow-xl px-2">
              <span>ENGINEERED TO </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentWord.word}
                  initial={{ opacity: 0, y: 30, rotateX: -60 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -30, rotateX: 60 }}
                  transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
                  className="inline-block"
                  style={{ color: currentWord.color }}
                >
                  {currentWord.word}
                </motion.span>
              </AnimatePresence>
            </h1>

            <p className="text-base sm:text-2xl md:text-3xl font-medium text-white/95 tracking-tight drop-shadow-md select-none px-4">
              Beyond infrastructure. <span className="font-bold text-white">Into performance</span>
            </p>
          </div>
        </Container>

        {/* Minimal Scroll Cue */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none select-none z-20 opacity-80"
        >
          <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-white/80 font-bold">
            SCROLL FOR DETAILS
          </span>
          <div className="w-5 h-8 rounded-full border border-white/40 flex justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-1.5 rounded-full bg-white"
            />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
