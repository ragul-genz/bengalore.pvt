"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShieldCheck, Handshake, Cpu, Layers } from "lucide-react";
import {
  Container,
  FadeIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/common";
import { TECHNOLOGY_PARTNERS, OEM_BRAND_PARTNERS, OEMBrandPartner } from "@/data/partners";
import { cn } from "@/lib/utils";

type FilterTag = "all" | "network" | "av" | "security" | "computing";

interface FilterOption {
  id: FilterTag;
  label: string;
  count: number;
}

export function Partners() {
  const [activeFilter, setActiveFilter] = useState<FilterTag>("all");

  const filterOptions: FilterOption[] = [
    { id: "all", label: "All 28+ OEM Brands", count: OEM_BRAND_PARTNERS.length },
    { id: "network", label: "Networking & Fiber", count: OEM_BRAND_PARTNERS.filter((b) => b.tag === "network").length },
    { id: "av", label: "Audio-Visual & Acoustics", count: OEM_BRAND_PARTNERS.filter((b) => b.tag === "av").length },
    { id: "security", label: "Security & Surveillance", count: OEM_BRAND_PARTNERS.filter((b) => b.tag === "security").length },
    { id: "computing", label: "Servers & IT Hardware", count: OEM_BRAND_PARTNERS.filter((b) => b.tag === "computing").length },
  ];

  const filteredBrands: OEMBrandPartner[] =
    activeFilter === "all"
      ? OEM_BRAND_PARTNERS
      : OEM_BRAND_PARTNERS.filter((brand) => brand.tag === activeFilter);

  // Split brands into 2 rows for the infinite cinema marquee
  const half = Math.ceil(OEM_BRAND_PARTNERS.length / 2);
  const row1Brands = OEM_BRAND_PARTNERS.slice(0, half);
  const row2Brands = OEM_BRAND_PARTNERS.slice(half);

  return (
    <section className="py-10 md:py-14 bg-[#F8FAFC] text-[#0F172A] relative overflow-hidden border-b border-slate-200">
      <Container size="default" className="relative z-10 space-y-10 sm:space-y-12">
        {/* 1. Public Sector Strategic Collaborations */}
        <div>
          <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10 space-y-4">
            <FadeIn
              mode="view"
              delay={0.03}
              y={8}
              duration={0.42}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B1F3A]/5 border border-[#0B1F3A]/15"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1F3A] font-mono">
                GOVERNMENT &amp; PUBLIC SECTOR ALLIANCES
              </span>
            </FadeIn>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-none uppercase">
              Powering Partnership
            </h2>

            <FadeIn
              as="p"
              mode="view"
              delay={0.2}
              y={10}
              className="text-base sm:text-xl text-slate-500 font-normal max-w-2xl mx-auto leading-relaxed"
            >
              Engineering dependable synergy one mission-critical deployment at a time
            </FadeIn>
          </div>

          {/* Strategic Partners Cards */}
          <StaggerGroup
            mode="view"
            stagger={0.07}
            delay={0.08}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {TECHNOLOGY_PARTNERS.map((partner) => (
              <StaggerItem
                key={partner.name}
                y={16}
                className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:-translate-y-1.5 hover:border-[#2563EB] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Subtle Brand Ribbon */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="space-y-4">
                  {partner.logo ? (
                    <div className="h-28 w-full rounded-xl bg-slate-50 p-1.5 flex items-center justify-center border border-slate-100 group-hover:scale-102 transition-transform">
                      <Image
                        src={partner.logo}
                        alt={`${partner.name} official emblem`}
                        width={240}
                        height={100}
                        className="max-h-24 max-w-[95%] w-auto h-auto object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2563EB]">
                      <Handshake className="w-6 h-6" />
                    </div>
                  )}

                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#2563EB] font-mono">
                      {partner.type}
                    </span>
                    <h3 className="text-lg font-bold font-heading text-[#0F172A] mt-0.5 leading-snug group-hover:text-[#2563EB] transition-colors">
                      {partner.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {partner.location}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed pt-1 line-clamp-3">
                    {partner.scopeOfWork}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center gap-2 text-[11px] font-semibold text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Authorized Association</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* 2. OEM Brand Ecosystem - Continuous Cinema Gliding Marquee Ticker */}
        <div className="pt-16 border-t border-slate-200 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#2563EB] font-bold flex items-center justify-center gap-2">
              <Cpu className="w-4 h-4" />
              GLOBAL OEM BRAND ECOSYSTEM • TIER-1 ALLIANCES
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0F172A] tracking-tight">
              Certified Hardware, Audio-Visual &amp; Optical Brands
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Turnkey integration with authentic manufacturer warranties, genuine components, and certified engineering deployments.
            </p>
          </div>

          {/* Gliding Infinite Marquee Ticker (2 Rows) */}
          <div className="space-y-4 overflow-hidden relative py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            {/* Row 1: Forward Infinite Glide */}
            <div className="animate-marquee-infinite flex gap-4">
              {[...row1Brands, ...row1Brands].map((brand, i) => (
                <a
                  key={`r1-${brand.name}-${i}`}
                  href={brand.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Visit ${brand.name} official website`}
                  className="w-52 sm:w-64 h-28 rounded-2xl bg-white p-2 flex flex-col items-center justify-center border border-slate-200 shadow-sm shrink-0 transition-transform hover:scale-105 hover:border-[#2563EB] cursor-pointer"
                >
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} official logo`}
                    width={190}
                    height={72}
                    className="max-h-16 max-w-[94%] w-auto h-auto object-contain"
                    loading="lazy"
                  />
                  <span className="text-[11px] font-bold text-slate-800 mt-1 truncate">
                    {brand.name}
                  </span>
                </a>
              ))}
            </div>

            {/* Row 2: Reverse Infinite Glide */}
            <div className="animate-marquee-reverse-infinite flex gap-4">
              {[...row2Brands, ...row2Brands].map((brand, i) => (
                <a
                  key={`r2-${brand.name}-${i}`}
                  href={brand.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Visit ${brand.name} official website`}
                  className="w-52 sm:w-64 h-28 rounded-2xl bg-white p-2 flex flex-col items-center justify-center border border-slate-200 shadow-sm shrink-0 transition-transform hover:scale-105 hover:border-[#2563EB] cursor-pointer"
                >
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} official logo`}
                    width={190}
                    height={72}
                    className="max-h-16 max-w-[94%] w-auto h-auto object-contain"
                    loading="lazy"
                  />
                  <span className="text-[11px] font-bold text-slate-800 mt-1 truncate">
                    {brand.name}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Interactive Category Filter Pills for Detailed Inspection */}
          <div className="space-y-6 pt-6">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveFilter(opt.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2",
                    activeFilter === opt.id
                      ? "bg-[#2563EB] text-white shadow-md border border-[#2563EB]"
                      : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200"
                  )}
                >
                  <span>{opt.label}</span>
                  <span
                    className={cn(
                      "text-[10px] px-1.5 py-0.5 rounded-full font-mono",
                      activeFilter === opt.id
                        ? "bg-white/25 text-white"
                        : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {opt.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Filtered OEM Brands Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
              {filteredBrands.map((brand) => (
                <a
                  key={brand.name}
                  href={brand.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Visit ${brand.name} official website`}
                  className="p-3 rounded-2xl border border-slate-200 bg-white hover:border-[#2563EB] hover:-translate-y-1 hover:shadow-md transition-all duration-300 text-center flex flex-col justify-between items-center group shadow-xs cursor-pointer"
                >
                  {/* Brand Logo Container */}
                  <div className="w-full h-24 sm:h-28 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-1.5 group-hover:scale-102 transition-transform">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} official logo`}
                      width={200}
                      height={84}
                      className="max-h-20 max-w-[94%] w-auto h-auto object-contain"
                      loading="lazy"
                    />
                  </div>

                  {/* Brand Details */}
                  <div className="mt-2 w-full">
                    <span className="text-xs sm:text-sm font-bold font-heading text-[#0F172A] group-hover:text-[#2563EB] transition-colors block truncate">
                      {brand.name}
                    </span>
                    <span className="text-[10.5px] text-slate-500 font-normal line-clamp-1 mt-0.5 block">
                      {brand.category}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Trust Banner Footer */}
          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#2563EB] shrink-0" />
              <span>Authentic OEM warranties, genuine components &amp; certified tier-1 engineer deployments.</span>
            </div>
            <span className="font-semibold text-[#0B1F3A]">28+ Tier-1 Global OEM Alliances</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
