import type { Metadata } from "next";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Building2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import {
  Container,
  ContactForm,
  FadeIn,
  StaggerGroup,
  StaggerItem,
  SocialLinks,
  PillarEmblem,
} from "@/components/common";
import { COMPANY_DETAILS } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us | Rajajinagar Office, Bangalore",
  description:
    "Connect with New Link Technologies Bangalore Pvt. Ltd. at No. 12/1, 1st Floor, 11th 'B' Main Road, Rajajinagar, Bangalore. Phone: +91 95359 63131, +91 95353 14141, +91 95356 31616, Email: sales-support@newlinktec.com.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact New Link Technologies Bangalore Pvt. Ltd.",
    description:
      "Direct communication channels, office location map, and corporate enquiry form.",
    url: "https://www.newlinktec.com/contact",
    images: ["/contact/company-contact-slide.png"],
  },
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/919535314141?text=${encodeURIComponent(
    "Hello New Link Technologies Bangalore Pvt. Ltd., I would like to enquire about your enterprise IT and infrastructure services."
  )}`;

  const mapsSearchUrl =
    "https://www.google.com/maps/search/?api=1&query=No.+12%2F1%2C+11th+%27B%27+Main+Road%2C+36th+Cross%2C+2nd+Block%2C+Rajajinagar%2C+Bangalore+-+560010";

  return (
    <div className="relative bg-[#F8FAFC] text-[#0F172A] selection:bg-[#0B1F3A] selection:text-white min-h-screen">
      {/* ======================================================== */}
      {/* 1. HERO SECTION: ICONIC OVERLAPPING "CONTACT US" LAYOUT */}
      {/* ======================================================== */}
      <section className="relative pt-24 sm:pt-28 pb-10 sm:pb-12 overflow-hidden border-b border-slate-200">
        <Container size="default" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left: Philosophy & Contact Purpose */}
            <div className="lg:col-span-7 space-y-7">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-[#0F172A] tracking-tight leading-snug">
                Connect with our executive engineering leadership in Bangalore.
              </h1>

              <div className="space-y-4 text-base sm:text-lg text-[#334155] font-normal leading-relaxed">
                <p>
                  Whether you require a turnkey project proposal, a detailed site survey for modular data centres, campus optical fiber expansion, or clean solar power integration, our senior team is ready to assist with rapid response times.
                </p>
                <p className="text-slate-600 text-sm sm:text-base">
                  Visit our corporate headquarters in Rajajinagar, Bangalore, or reach out directly to Director M.G. Girish and our technical project desk for immediate consultations and RFP submissions.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600">
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>DIRECT EXECUTIVE DESK</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                  <span>RAJAJINAGAR, BANGALORE</span>
                </div>
              </div>
            </div>

            {/* Right: Vertical Pillar - Modern Editorial High-Contrast Typography */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end order-first lg:order-last mb-4 lg:mb-0">
              <div className="relative w-full max-w-[320px] sm:max-w-[360px] md:w-[380px] lg:w-[400px] h-[340px] sm:h-[420px] md:h-[480px] rounded-3xl bg-[#090C15] border border-white/10 p-6 sm:p-8 md:p-9 shadow-2xl flex flex-col justify-between overflow-hidden select-none">
                {/* Brand Red Accent Stroke (Matching New Link Logo) */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#DC2626] z-20" />

                {/* Subtle Authentic Background */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                  <Image
                    src="/projects/luxury-boardroom-vc.jpg"
                    alt=""
                    fill
                    sizes="400px"
                    aria-hidden="true"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090C15] via-[#090C15]/85 to-[#090C15]/70" />
                </div>

                {/* Animated Emblem */}
                <PillarEmblem theme="contact" badgeText="24HR SLA RESPONSE" />

                <div className="relative z-10 text-left space-y-0.5 sm:space-y-1 overflow-visible whitespace-nowrap">
                  <span className="block text-4xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight text-white leading-[0.9]">
                    Contact
                  </span>
                  <span className="block text-4xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight text-white leading-[0.9]">
                    Us
                  </span>
                  <p className="pt-3 sm:pt-4 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-slate-300 font-bold">
                    CONNECTING VALUES
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ======================================================== */}
      {/* 2. FOUR HORIZONTAL VALUE CARDS */}
      {/* ======================================================== */}
      <section className="py-8 sm:py-10 bg-[#090C15] border-b border-white/10 select-none text-white">
        <Container size="default">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-950 flex flex-col justify-center items-center text-center shadow-xl hover:scale-[1.02] transition-transform duration-300 min-h-[140px]">
              <h3 className="text-xl sm:text-2xl font-extrabold font-heading tracking-tight text-[#0F172A]">
                Rajajinagar HQ
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-1">Bangalore Central Office</p>
            </div>

            <div className="bg-white/[0.06] border border-white/15 rounded-3xl p-6 sm:p-8 text-white flex flex-col justify-center items-center text-center shadow-xl hover:bg-white/10 transition-all duration-300 min-h-[140px]">
              <h3 className="text-xl sm:text-2xl font-extrabold font-heading tracking-tight text-white">
                Direct Calls
              </h3>
              <p className="text-xs text-slate-300 font-mono mt-1">+91 95359 63131 &bull; +91 95353 14141</p>
              <p className="text-xs text-slate-300 font-mono mt-0.5">+91 95356 31616</p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-950 flex flex-col justify-center items-center text-center shadow-xl hover:scale-[1.02] transition-transform duration-300 min-h-[140px]">
              <h3 className="text-xl sm:text-2xl font-extrabold font-heading tracking-tight text-[#0F172A]">
                WhatsApp Desk
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-1">Instant Technical Chat</p>
            </div>

            <div className="bg-white/[0.06] border border-white/15 rounded-3xl p-6 sm:p-8 text-white flex flex-col justify-center items-center text-center shadow-xl hover:bg-white/10 transition-all duration-300 min-h-[140px]">
              <h3 className="text-xl sm:text-2xl font-bold font-heading tracking-tight text-center text-white">
                24hr Response
              </h3>
              <p className="text-xs text-slate-300 font-mono mt-1">RFP &amp; Site Assessment</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Grid: Form + Balanced Corporate Information */}
      <section className="py-10 md:py-14 relative overflow-hidden bg-[#F8FAFC]">

        <Container size="default" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Form + Credentials & Map (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <FadeIn mode="view" delay={0.06} y={16}>
                <ContactForm />
              </FadeIn>

              {/* Credentials & Map balanced directly below the form on the left side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Official Corporate Contact Presentation Card */}
                <FadeIn mode="view" delay={0.1} y={16} className="bg-[#0B1F3A] rounded-3xl border border-[#142B4A] p-5 shadow-xl space-y-3 text-white flex flex-col justify-between">
                  <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-white">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>ISO 9001:2015 &amp; PSU CREDENTIALS</span>
                  </div>
                  <div className="relative aspect-16/10 w-full rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                    <Image
                      src="/contact/company-contact-slide.png"
                      alt="New Link Technologies Official Corporate Contact Slide"
                      fill
                      className="object-contain"
                    />
                  </div>
                </FadeIn>

                {/* Directions & Map Card */}
                <FadeIn mode="view" delay={0.12} y={16} className="bg-[#0B1F3A] rounded-3xl border border-[#142B4A] p-5 shadow-xl space-y-3 text-white flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs sm:text-sm font-bold font-heading text-white truncate">
                      Rajajinagar Office Map
                    </h4>
                    <a
                      href={mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-white hover:text-slate-200 transition-colors shrink-0"
                    >
                      <span>Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="relative aspect-16/10 w-full rounded-2xl overflow-hidden border border-white/15 bg-black/60 shadow-inner">
                    <iframe
                      title="New Link Technologies Location Map - Rajajinagar Bangalore"
                      src="https://maps.google.com/maps?q=No.+12%2F1%2C+11th+%27B%27+Main+Road%2C+36th+Cross%2C+2nd+Block%2C+Rajajinagar%2C+Bangalore+-+560010&t=&z=15&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full filter invert-[0.9] hue-rotate-180 contrast-125"
                    />
                  </div>
                </FadeIn>
              </div>
            </div>

            {/* Direct Contact Details & Action Cards (5 cols) */}
            <StaggerGroup mode="view" stagger={0.09} delay={0.1} className="lg:col-span-5 space-y-6">
              {/* Official Corporate Office Card */}
              <StaggerItem y={16} className="bg-[#0B1F3A] rounded-3xl border border-[#142B4A] p-6 sm:p-7 shadow-xl space-y-5 text-white">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-white uppercase tracking-wider">
                    <Building2 className="w-4 h-4 text-[#DC2626]" />
                    <span>Bangalore Headquarters</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    ACTIVE
                  </span>
                </div>

                {/* Executive Leadership Spotlight */}
                <div className="space-y-3">
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                    Executive Leadership
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    {COMPANY_DETAILS.leadership.directors.map((dir) => (
                      <div
                        key={dir.name}
                        className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center gap-3.5 hover:border-white/30 hover:bg-white/[0.05] transition-all duration-300"
                      >
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/15 shadow-md shrink-0 bg-slate-900">
                          <Image
                            src={dir.image}
                            alt={`${dir.name} - ${dir.role}, New Link Technologies Bangalore Pvt. Ltd.`}
                            fill
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-white font-heading truncate">
                            {dir.name}
                          </p>
                          <p className="text-[11px] text-[#DC2626] font-bold font-mono truncate">
                            {dir.role} • New Link Technologies Bangalore Pvt. Ltd.
                          </p>
                          <a
                            href={`tel:${dir.phoneRaw}`}
                            className="text-xs text-slate-300 hover:text-white font-mono flex items-center gap-1.5 pt-0.5"
                          >
                            <Phone className="w-3 h-3 text-white" />
                            <span>{dir.phone}</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-3 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="text-xs sm:text-sm leading-relaxed">
                      <p className="font-bold text-white font-heading">Registered Office</p>
                      <p className="text-slate-300">{COMPANY_DETAILS.contact.address.line1}</p>
                      <p className="text-slate-300">{COMPANY_DETAILS.contact.address.line2}</p>
                      <p className="text-slate-300">{COMPANY_DETAILS.contact.address.line3}</p>
                      <p className="text-white font-bold font-mono">
                        {COMPANY_DETAILS.contact.address.city} - {COMPANY_DETAILS.contact.address.postalCode}
                      </p>
                    </div>
                  </div>

                  {/* Telephone with Click-to-Call */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#DC2626] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] font-mono uppercase text-slate-400">Direct Telephone</p>
                      {COMPANY_DETAILS.contact.phones.map((p) => (
                        <a
                          key={p.raw}
                          href={`tel:${p.raw}`}
                          className="block text-sm font-bold font-mono text-white hover:text-blue-300 transition-colors"
                        >
                          {p.display}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Email with mailto */}
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#DC2626] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] font-mono uppercase text-slate-400">Official Tender &amp; Sales Support</p>
                      {COMPANY_DETAILS.contact.emails.map((emailAddr) => (
                        <a
                          key={emailAddr}
                          href={`mailto:${emailAddr}`}
                          className="block text-sm font-bold font-mono text-white hover:text-blue-300 transition-colors break-all"
                        >
                          {emailAddr}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#DC2626] shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-slate-400">Operating Hours</p>
                      <p className="text-xs text-slate-300 font-mono">
                        Monday – Saturday: 9:30 AM – 6:30 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>

              {/* Direct WhatsApp Action Card */}
              <StaggerItem y={16} className="bg-[#051C14] text-white rounded-3xl p-6 border border-emerald-500/30 shadow-xl flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider">
                    <MessageCircle className="w-4 h-4" />
                    <span>Instant Messaging</span>
                  </div>
                  <h4 className="text-base font-bold font-heading text-white">
                    WhatsApp Enterprise Desk
                  </h4>
                  <p className="text-xs text-emerald-200/80 font-light">
                    Direct communication with Director M.G. Girish.
                  </p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-slate-950 text-xs font-bold font-mono uppercase tracking-wider transition-all shadow-lg shadow-[#25D366]/20 shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-slate-950" />
                  <span>Connect</span>
                </a>
              </StaggerItem>

              {/* Official Social Media Channels */}
              <StaggerItem y={16} className="bg-[#0B1F3A] text-white rounded-3xl p-6 border border-[#142B4A] shadow-xl space-y-3">
                <div className="space-y-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                    Official Social Channels
                  </p>
                  <h4 className="text-base font-bold font-heading text-white">
                    Follow New Link Technologies
                  </h4>
                </div>
                <SocialLinks showLabels />
              </StaggerItem>
            </StaggerGroup>
          </div>
        </Container>
      </section>
    </div>
  );
}
