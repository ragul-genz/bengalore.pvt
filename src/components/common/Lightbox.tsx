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
      className="fixed inset-0 z-[9999] h-[100dvh] w-screen flex flex-col items-center justify-between bg-black/95 backdrop-blur-md p-4 sm:p-6 select-none"
      onClick={onClose}
      onDoubleClick={onClose}
    >
      {/* Header Bar */}
      <div
        className="w-full max-w-6xl flex items-center justify-between gap-4 text-white z-10 shrink-0"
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

      {/* Image Preview Area */}
      <div
        className="flex-1 w-full max-w-6xl min-h-0 flex items-center justify-center p-2 sm:p-4 overflow-auto"
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={onClose}
      >
        <div
          className="relative transition-transform duration-200 ease-out max-h-full max-w-full flex items-center justify-center"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={1600}
            height={1000}
            className="max-h-[76dvh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-white/15 cursor-zoom-out"
            priority
          />
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="text-center text-xs text-slate-300 py-1 shrink-0">
        <span>Double-click image, press Esc, or click Close to return</span>
      </div>
    </div>,
    document.body
  );
}
