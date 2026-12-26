"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera, Maximize2 } from "lucide-react";
import { Container, Lightbox } from "@/components/common";

type GalleryCategory = "All" | "Project Sites" | "Kannadotsava" | "Manufacturer Forum";

interface PhotoItem {
  src: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  isPortrait?: boolean;
}

const GALLERY_PHOTOS: PhotoItem[] = [
  // Project & Client Site Photos
  { src: "/clients/photos/uas-raichur-datacenter-inauguration.jpg", title: "UAS Raichur — Data Centre Inauguration", category: "Project Sites" },
  { src: "/clients/photos/uas-raichur-server-farm.jpg", title: "UAS Raichur — Enterprise Server Farm", category: "Project Sites" },
  { src: "/clients/photos/uas-raichur-noc-monitoring.jpg", title: "UAS Raichur — NOC Monitoring Room", category: "Project Sites" },
  { src: "/clients/photos/uas-raichur-patch-panels.jpg", title: "UAS Raichur — Structured Patch Panels", category: "Project Sites" },
  { src: "/clients/photos/naac-solar-rooftop.jpg", title: "NAAC — 220 kWp Rooftop Solar Plant", category: "Project Sites" },
  { src: "/clients/photos/naac-solar-leadership.jpg", title: "NAAC — Solar EPC Handover", category: "Project Sites" },
  { src: "/clients/photos/naac-solar-inverter.jpg", title: "NAAC — Solar Inverter & Grid Sync", category: "Project Sites" },
  { src: "/clients/photos/tumkur-auditorium.jpg", title: "Tumkur University — Smart Auditorium", category: "Project Sites" },
  { src: "/clients/photos/tumkur-computer-lab.jpg", title: "Tumkur University — Computer Lab", category: "Project Sites" },
  { src: "/clients/photos/tumkur-inauguration.jpg", title: "Tumkur University — Project Inauguration", category: "Project Sites" },
  { src: "/clients/photos/sjbit-campus-fiber-handover.jpg", title: "SJBIT — Campus Optical Fiber Handover", category: "Project Sites" },
  { src: "/clients/photos/igich-hospital-campus.jpg", title: "IGICH — Hospital Campus Deployment", category: "Project Sites" },

  // Kannadotsava Marathon Event Photos
  { src: "/events/kannadotsava/marathon-inauguration-2026.jpg", title: "Kannadotsava Marathon — Inauguration", category: "Kannadotsava" },
  { src: "/events/kannadotsava/marathon-crowd-2026.jpg", title: "Kannadotsava Marathon — Runners Gathering", category: "Kannadotsava" },
  { src: "/events/kannadotsava/marathon-winners-2026.jpg", title: "Kannadotsava Marathon — Winners & Podium", category: "Kannadotsava" },
  { src: "/events/kannadotsava/hero-vidhana-soudha.jpg", title: "Kannadotsava — Vidhana Soudha Flag-Off", category: "Kannadotsava" },
  { src: "/events/kannadotsava/hero-group.webp", title: "Kannadotsava — Team & Participants", category: "Kannadotsava" },
  { src: "/events/kannadotsava/hero-action.jpg", title: "Kannadotsava — Run Action", category: "Kannadotsava" },
  { src: "/events/kannadotsava/hero-1.jpg", title: "Kannadotsava — Stage & Community", category: "Kannadotsava" },
  { src: "/events/kannadotsava/hero-2.jpg", title: "Kannadotsava — Event Highlights", category: "Kannadotsava" },
  { src: "/events/kannadotsava/medal-front-back.jpg", title: "Kannadotsava — Finisher Medal", category: "Kannadotsava", isPortrait: true },
  { src: "/events/kannadotsava/medal.jpg", title: "Kannadotsava — Medal Showcase", category: "Kannadotsava", isPortrait: true },
  { src: "/events/kannadotsava/tshirt.jpg", title: "Kannadotsava — Official Jersey", category: "Kannadotsava", isPortrait: true },
  { src: "/events/kannadotsava/certificate.jpg", title: "Kannadotsava — Appreciation Certificate", category: "Kannadotsava", isPortrait: true },

  // Manufacturer Forum 2023 Photos
  { src: "/events/manufacturer-forum/forum-01-delegate.jpg", title: "Manufacturer Forum — Delegate Registration", category: "Manufacturer Forum", isPortrait: true },
  { src: "/events/manufacturer-forum/forum-02-keynote-podium.jpg", title: "Manufacturer Forum — Keynote Podium", category: "Manufacturer Forum" },
  { src: "/events/manufacturer-forum/forum-03-welcome-banner.jpg", title: "Manufacturer Forum — Welcome Stage", category: "Manufacturer Forum" },
  { src: "/events/manufacturer-forum/forum-04-networking.jpg", title: "Manufacturer Forum — Industry Networking", category: "Manufacturer Forum" },
  { src: "/events/manufacturer-forum/forum-05-audience.jpg", title: "Manufacturer Forum — Summit Audience", category: "Manufacturer Forum" },
  { src: "/events/manufacturer-forum/forum-06-badges.jpg", title: "Manufacturer Forum — Delegate Badges", category: "Manufacturer Forum" },
  { src: "/events/manufacturer-forum/forum-07-stage-wide.jpg", title: "Manufacturer Forum — Main Hall", category: "Manufacturer Forum" },
  { src: "/events/manufacturer-forum/forum-08-speaker-podium-1.jpg", title: "Manufacturer Forum — Speaker Address", category: "Manufacturer Forum" },
  { src: "/events/manufacturer-forum/forum-09-speaker-podium-2.jpg", title: "Manufacturer Forum — Leadership Talk", category: "Manufacturer Forum", isPortrait: true },
  { src: "/events/manufacturer-forum/forum-10-speaker-podium-3.jpg", title: "Manufacturer Forum — Technical Session", category: "Manufacturer Forum" },
  { src: "/events/manufacturer-forum/forum-11-moderator.jpg", title: "Manufacturer Forum — Panel Moderator", category: "Manufacturer Forum", isPortrait: true },
  { src: "/events/manufacturer-forum/forum-12-speaker-shankar.jpg", title: "Manufacturer Forum — Guest Speaker", category: "Manufacturer Forum", isPortrait: true },
  { src: "/events/manufacturer-forum/forum-13-speaker-podium-4.jpg", title: "Manufacturer Forum — Partner Address", category: "Manufacturer Forum", isPortrait: true },
  { src: "/events/manufacturer-forum/forum-14-panelist.jpg", title: "Manufacturer Forum — Panel Discussion", category: "Manufacturer Forum", isPortrait: true },
];

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Project Sites",
  "Kannadotsava",
  "Manufacturer Forum",
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    image: string;
    title: string;
    caption: string;
  }>({ isOpen: false, image: "", title: "", caption: "" });

  const filteredPhotos =
    activeCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  return (
    <div className="relative bg-[#F8FAFC] text-[#0F172A] min-h-screen">
      {/* Header */}
      <section className="pt-28 sm:pt-32 pb-10 sm:pb-12 bg-[#0B1F3A] text-white border-b border-white/10">
        <Container size="default">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-wider text-slate-200">
              <Camera className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Photo Archive</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight text-white">
              Gallery
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Authentic on-site photographs from our enterprise project deployments, Kannadotsava
              community events, and manufacturer summits.
            </p>
          </div>
        </Container>
      </section>

      {/* Filter Tabs + Photo Grid */}
      <section className="py-10 sm:py-14">
        <Container size="default">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#0B1F3A] text-white shadow-md"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-[#0B1F3A]/40 hover:text-[#0B1F3A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredPhotos.map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() =>
                  setLightbox({
                    isOpen: true,
                    image: photo.src,
                    title: photo.title,
                    caption: photo.category,
                  })
                }
                className={`group relative aspect-4/3 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer ${
                  photo.isPortrait ? "bg-[#0B1F3A]" : "bg-slate-900"
                }`}
              >
                {photo.isPortrait && (
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    aria-hidden="true"
                    className="object-cover object-top blur-xl scale-110 opacity-40 pointer-events-none"
                  />
                )}
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={
                    photo.isPortrait
                      ? "object-contain object-center p-2 group-hover:scale-105 transition-transform duration-500"
                      : "object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/20 text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                  {photo.category}
                </span>

                <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/60 border border-white/20 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>

                <div className="absolute bottom-3 left-4 right-4">
                  <p className="text-sm font-bold text-white leading-snug line-clamp-2">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Container>
      </section>

      <Lightbox
        isOpen={lightbox.isOpen}
        imageSrc={lightbox.image}
        imageAlt={lightbox.title}
        title={lightbox.title}
        caption={lightbox.caption}
        onClose={() => setLightbox({ ...lightbox, isOpen: false })}
      />
    </div>
  );
}
