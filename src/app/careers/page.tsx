"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Users,
} from "lucide-react";
import { Container } from "@/components/common";
import { COMPANY_DETAILS } from "@/data/company";

interface CareerRole {
  id: string;
  title: string;
  openPositions: number;
  jobDescription: string;
  areasOfOpportunity?: string[];
  rolesAndResponsibilities: string[];
  requirements: string[];
}

const WHY_WORK_WITH_US = [
  "Work on real-world IT and infrastructure projects.",
  "Learn and work with leading technology brands.",
  "Gain practical experience in government and corporate projects.",
  "Develop technical, communication and professional skills.",
  "Work with an experienced and collaborative team.",
  "Build your career in a growing technology organisation.",
  "Get opportunities for professional development and career advancement.",
];

const CAREER_OPENINGS: CareerRole[] = [
  {
    id: "sales-executive",
    title: "Sales Executive",
    openPositions: 2,
    jobDescription:
      "We are looking for enthusiastic and target-oriented Sales Executives to identify business opportunities, generate leads and develop customer relationships.",
    rolesAndResponsibilities: [
      "Identify and generate new business opportunities.",
      "Contact prospective customers through calls, emails and meetings.",
      "Promote the company's IT products and solutions.",
      "Understand customer requirements and coordinate with technical teams.",
      "Prepare quotations and follow up with customers.",
      "Maintain client relationships and support business closures.",
      "Achieve assigned sales targets.",
    ],
    requirements: [
      "Good communication and negotiation skills.",
      "Interest in sales, marketing and business development.",
      "Basic knowledge of computers and IT products.",
      "Ability to interact with customers and generate leads.",
      "Fresher's and experienced candidates can apply.",
    ],
  },
  {
    id: "technical-engineers",
    title: "Technical Engineers",
    openPositions: 2,
    jobDescription:
      "We are looking for technically skilled candidates interested in IT infrastructure, networking, security systems and project implementation.",
    rolesAndResponsibilities: [
      "Assist in IT infrastructure and networking projects.",
      "Support installation, configuration and troubleshooting.",
      "Work on CCTV, networking, firewall and IT hardware solutions.",
      "Assist in technical site surveys and project execution.",
      "Coordinate with vendors, customers and project teams.",
      "Prepare technical reports and project documentation.",
      "Provide technical support during project implementation.",
    ],
    requirements: [
      "Diploma or Degree in Electronics, Computer Science, IT or a related field.",
      "Basic knowledge of networking, hardware and IT infrastructure.",
      "Troubleshooting and problem-solving skills.",
      "Willingness to travel to project sites when required.",
      "Freshers with relevant technical knowledge are welcome.",
    ],
  },
  {
    id: "freshers-graduate-trainee",
    title: "Freshers – Graduate Trainee Opportunities",
    openPositions: 10,
    jobDescription:
      "We welcome fresh graduates who are enthusiastic about starting their careers in the technology and IT industry. Selected candidates will receive practical exposure to different business and technical functions.",
    areasOfOpportunity: [
      "Sales and Business Development.",
      "Digital Marketing and Customer Coordination.",
      "IT Technical Support.",
      "Networking and Infrastructure.",
      "Tender and Procurement Support.",
      "Project Coordination.",
      "Software and IT Solutions.",
    ],
    rolesAndResponsibilities: [
      "Support daily business and operational activities.",
      "Assist teams in customer coordination and follow-ups.",
      "Learn about IT products, solutions and services.",
      "Support documentation and reporting activities.",
      "Coordinate with internal teams and vendors.",
      "Participate in training and practical project activities.",
    ],
    requirements: [
      "Good communication and basic computer skills.",
      "Willingness to learn new technologies.",
      "Positive attitude and teamwork.",
      "Both fresh graduates and candidates seeking their first professional opportunity are encouraged to apply.",
    ],
  },
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    resumeNote: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSelectRole = (role: CareerRole) => {
    setSelectedRole(role);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedRole(null);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    const subject = `Career Application: ${selectedRole.title} - ${formData.name}`;
    const body = [
      `Position Applied For: ${selectedRole.title}`,
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `LinkedIn Profile URL: ${formData.linkedin || "N/A"}`,
      `Resume Link / Details: ${formData.resumeNote || "Attached"}`,
    ].join("\n");

    setSubmitted(true);
    window.location.href = `mailto:${COMPANY_DETAILS.contact.email}?cc=sales-support@newlinktec.com&subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildWhatsAppUrl = () => {
    if (!selectedRole) return "#";
    const msg = [
      `Hello New Link Technologies team,`,
      `I would like to apply for: ${selectedRole.title}`,
      formData.name ? `Name: ${formData.name}` : "",
      formData.phone ? `Phone: ${formData.phone}` : "",
      formData.email ? `Email: ${formData.email}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/919535314141?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="relative bg-white text-[#0F172A] min-h-screen">
      {/* Top dark strip for fixed transparent Navbar contrast */}
      <div className="h-20 sm:h-24 bg-[#0B1F3A] border-b border-white/10" />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container size="default">
          {!selectedRole ? (
            /* ============================================================ */
            /* MAIN CAREER PAGE (2-COLUMN EDITORIAL LAYOUT)                 */
            /* ============================================================ */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column */}
              <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1F3A]/5 border border-[#0B1F3A]/15 text-[11px] font-mono font-bold uppercase tracking-wider text-[#0B1F3A]">
                  <Briefcase className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Bangalore, Karnataka</span>
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-800 tracking-tight">
                  Career
                </h1>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Connecting Values. Engineering the Future.
                </p>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-8 space-y-8">
                {/* Headline + Intro */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0B1F3A]">
                      Build Your Future With New Link!
                    </h2>
                    <p className="text-sm sm:text-base font-semibold italic text-[#DC2626]">
                      Grow Your Career. Explore Technology. Create Opportunities.
                    </p>
                  </div>

                  <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    <p>
                      At <strong className="text-[#0F172A]">New Link Technologies Bangalore Pvt. Ltd.</strong>,
                      we believe that talented people are the foundation of innovation and success.
                    </p>
                    <p>
                      We are an IT solutions and system integration company delivering technology
                      solutions to State &amp; Central Government and PSU Organisations, educational
                      institutions and corporate clients.
                    </p>
                    <p>
                      We provide opportunities to work on real-world projects across IT
                      Infrastructure, Networking, Cybersecurity, Surveillance, Data Centres, Audio
                      Visual solutions, Software, Digital transformation, MEP Works and Renewable
                      Energy.
                    </p>
                    <p>
                      Whether you are an experienced professional or a fresher looking to begin your
                      career, New Link offers an opportunity to learn, contribute and grow.
                    </p>
                  </div>
                </div>

                {/* Why Work With Us? */}
                <div className="space-y-3">
                  <h2 className="text-2xl font-bold font-heading text-[#0F172A]">
                    Why Work With Us?
                  </h2>
                  <ul className="space-y-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {WHY_WORK_WITH_US.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="text-[#DC2626] font-bold mt-0.5">▸</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Current Job Openings */}
                <div className="rounded-2xl border border-slate-300 bg-white p-6 sm:p-8 shadow-xs space-y-4">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold font-heading text-[#0F172A]">
                      Current Job Openings
                    </h2>
                    <p className="text-sm text-slate-500">
                      We are currently inviting applications for the following positions. Click any
                      role to view full details and apply.
                    </p>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {CAREER_OPENINGS.map((role, idx) => (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => handleSelectRole(role)}
                        className="w-full text-left py-3.5 px-3 -mx-3 rounded-xl hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer group"
                      >
                        <div>
                          <p className="text-base font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                            {idx + 1}. {role.title}
                          </p>
                          <p className="text-xs font-mono text-slate-500 mt-0.5 flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-[#DC2626]" />
                            <span>Open Positions: {role.openPositions}</span>
                          </p>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#2563EB] shrink-0">
                          Click to Apply →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* How to Apply Footer Note */}
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-2 text-sm text-slate-600">
                  <h3 className="text-base font-bold font-heading text-[#0B1F3A]">
                    How to Apply
                  </h3>
                  <p>
                    Interested candidates can submit their applications through our online career
                    application form by selecting a role above, or send their updated resume directly
                    to{" "}
                    <a
                      href={`mailto:${COMPANY_DETAILS.contact.email}`}
                      className="text-[#2563EB] font-bold hover:underline"
                    >
                      {COMPANY_DETAILS.contact.email}
                    </a>{" "}
                    /{" "}
                    <a
                      href="mailto:sales-support@newlinktec.com"
                      className="text-[#2563EB] font-bold hover:underline"
                    >
                      sales-support@newlinktec.com
                    </a>
                    .
                  </p>
                  <div className="pt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
                      Bangalore, Karnataka
                    </span>
                    <span>New Link Technologies Bangalore Pvt. Ltd.</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ============================================================ */
            /* SELECTED JOB DETAIL + 3-COLUMN APPLICATION FORM              */
            /* ============================================================ */
            <div className="space-y-8">
              <div className="space-y-3 border-b border-slate-200 pb-6">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#0B1F3A] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Current Job Openings</span>
                </button>

                <div className="space-y-1">
                  <p className="text-lg sm:text-xl font-bold font-heading text-slate-600">
                    Join Our Team
                  </p>
                  <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-[#0B1F3A]">
                    {selectedRole.title}
                  </h1>
                  <p className="text-xs font-mono text-[#DC2626] font-bold uppercase tracking-wider">
                    Open Positions: {selectedRole.openPositions} • Bangalore, Karnataka
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Column 1: About & Job Description */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                      About New Link Technologies
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      New Link Technologies Bangalore Pvt. Ltd. delivers IT infrastructure,
                      Networking, Cybersecurity, Surveillance, Data Centres, Audio Visual solutions,
                      Software, MEP Works and Renewable Energy to Government, PSU, educational,
                      and corporate clients.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                      Job Description
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {selectedRole.jobDescription}
                    </p>
                  </div>

                  {selectedRole.areasOfOpportunity && (
                    <div className="space-y-2">
                      <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                        Areas of Opportunity
                      </h2>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                        {selectedRole.areasOfOpportunity.map((area) => (
                          <li key={area}>{area}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Column 2: Roles & Responsibilities + Requirements */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                      Roles and Responsibilities
                    </h2>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 leading-relaxed">
                      {selectedRole.rolesAndResponsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-lg font-bold font-heading text-[#0F172A]">
                      Requirements
                    </h2>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 leading-relaxed">
                      {selectedRole.requirements.map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Column 3: Online Career Application Form */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-4">
                  <h2 className="text-lg font-bold font-heading text-[#0B1F3A]">
                    Online Career Application
                  </h2>

                  {submitted && (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        Your email draft has been opened. Please attach your updated resume and send
                        to <strong>{COMPANY_DETAILS.contact.email}</strong>.
                      </span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Name <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Email <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Phone <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Job Role
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={selectedRole.title}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-100 text-sm text-slate-700 font-medium cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        LinkedIn Profile URL
                      </label>
                      <input
                        type="url"
                        value={formData.linkedin}
                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/your-profile"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Resume Link / Experience Summary
                      </label>
                      <textarea
                        rows={2}
                        value={formData.resumeNote}
                        onChange={(e) => setFormData({ ...formData, resumeNote: e.target.value })}
                        placeholder="Paste Google Drive resume link or note"
                        className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#142B4A] text-white text-sm font-bold transition-all shadow-md cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Application</span>
                    </button>
                  </form>

                  <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-slate-950 text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Apply via WhatsApp</span>
                    </a>
                    <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
                      <Mail className="w-3 h-3" />
                      <span>{COMPANY_DETAILS.contact.email}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
