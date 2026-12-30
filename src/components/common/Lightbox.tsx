"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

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
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [prevImage, setPrevImage] = useState<string>(imageSrc);

  // Reset zoom level during render when image changes
  if (prevImage !== imageSrc) {
    setPrevImage(imageSrc);
    setZoomLevel(1);
  }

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
      className="fixed inset-0 z-[9999] h-[100dvh] w-screen flex flex-col items-center justify-between bg-[#071426]/95 p-3 sm:p-5 select-none overflow-hidden"
      onClick={onClose}
      onDoubleClick={onClose}
    >
      {/* Ambient full-screen image backdrop so there are no harsh black bars */}
      <Image
        src={imageSrc}
        alt=""
        fill
        aria-hidden="true"
        sizes="100vw"
        className="object-cover object-center blur-2xl scale-110 opacity-30 pointer-events-none"
      />
      <div className="absolute inset-0 bg-[#050B14]/55 pointer-events-none" />

      {/* Header Bar */}
      <div
        className="relative w-full max-w-[1440px] flex items-center justify-between gap-4 text-white z-20 shrink-0 bg-[#050B14]/70 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-0.5 min-w-0">
          <p className="text-sm sm:text-base font-bold font-heading truncate">{title || imageAlt}</p>
          {caption && <p className="text-xs text-slate-300 truncate">{caption}</p>}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomLevel((prev) => Math.min(prev + 0.3, 2.5))}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            title="Zoom in"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel((prev) => Math.max(prev - 0.3, 0.8))}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            title="Zoom out"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setZoomLevel(1)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            title="Reset zoom"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors ml-2 shadow-lg cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Full-Screen Image Preview Area */}
      <div
        className="relative z-10 flex-1 w-full max-w-[1440px] min-h-0 flex items-center justify-center p-2 sm:p-3 overflow-auto"
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={onClose}
      >
        <div
          className="relative w-full h-full flex items-center justify-center transition-transform duration-200 ease-out"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={1920}
            height={1080}
            quality={100}
            className="max-h-[82dvh] max-w-[94vw] w-auto h-auto object-contain rounded-xl shadow-2xl border border-white/15 cursor-zoom-out"
            priority
          />
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="relative z-20 text-center text-xs text-slate-300 py-1 shrink-0">
        <span>Double-click image, press Esc, or click Close to return</span>
      </div>
    </div>,
    document.body
  );
}
