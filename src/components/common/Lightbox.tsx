"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X } from "lucide-react";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt: string;
  title?: string;
  caption?: string;
}

export function Lightbox({
  isOpen,
  onClose,
  imageSrc,
  imageAlt,
  title,
  caption,
}: LightboxProps) {
  // Handle body overflow lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] h-[100dvh] w-screen flex items-center justify-center bg-[#071426]/92 backdrop-blur-md p-3 sm:p-6 select-none overflow-hidden"
      onClick={onClose}
    >
      {/* Responsive System-Style Preview Window (No top zoom bar) */}
      <div
        className="relative z-10 w-full max-w-6xl max-h-[92dvh] flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0B1F3A] border border-white/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* System-style top title strip */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#050B14]/90 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold font-heading text-white truncate">
                {title || imageAlt}
              </p>
              {caption && (
                <p className="text-[11px] text-sky-200/80 truncate">{caption}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-red-700 text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
            aria-label="Close preview"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>

        {/* Responsive System-Style Image Canvas */}
        <div
          className="relative flex-1 min-h-0 w-full flex items-center justify-center bg-[#050B14] p-2 sm:p-4 cursor-pointer"
          onDoubleClick={onClose}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={2560}
            height={1440}
            quality={100}
            className="max-h-[76dvh] w-auto max-w-full h-auto object-contain rounded-xl"
            priority
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
