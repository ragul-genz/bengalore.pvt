"use client";

import React, { useState } from "react";
import { ArrowLeft, Briefcase, CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { Container } from "@/components/common";
import { COMPANY_DETAILS } from "@/data/company";

interface JobOpening {
  id: string;
  title: string;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
  niceToHave: string[];
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: "network-fiber-engineer",
    title: "Network & Fiber Optic Engineer",
    location: "Bengaluru, Karnataka",
    type: "Full-Time",
    summary:
      "We are seeking a hands-on Network & Fiber Optic Engineer to design, deploy, splice, test, and commission structured cabling and campus optical fiber backbones across government, university, and enterprise sites.",
    requirements: [
      "Diploma or Bachelor's Degree in Electronics, Telecommunication, IT, or related field.",
      "2–5 years of experience in structured cabling (Cat6/Cat6A), OFC splicing, OTDR testing, and enterprise switching.",
      "Strong knowledge of rack dressing, patch panel termination, and campus LAN/WAN troubleshooting.",
      "Ability to coordinate with site supervisors and deliver projects within strict timelines.",
      "Good documentation and client communication skills.",
    ],
    niceToHave: [
      "Experience with Cisco, Aruba, D-Link, or CommScope enterprise deployments.",
      "Familiarity with PSU, university, or government tender project execution.",
    ],
  },
  {
    id: "av-auditorium-engineer",
    title: "AV & Auditorium Systems Engineer",
    location: "Bengaluru, Karnataka",
    type: "Full-Time",
    summary:
      "Join our Smart AV division to engineer, install, and commission auditorium LED walls, digital conference systems, acoustic solutions, and executive boardroom automation.",
    requirements: [
      "Diploma or Bachelor's Degree in Electronics, Audio-Visual Engineering, or related discipline.",
      "2–4 years of experience in professional AV integration, DSP audio tuning, and LED display walls.",
      "Hands-on familiarity with video conferencing systems, PTZ cameras, microphones, and control processors.",
      "Strong schematic reading and on-site commissioning skills.",
      "Willingness to travel to institutional and corporate project sites across Karnataka.",
    ],
    niceToHave: [
      "Experience with Yealink, Bosch, JBL, Harman, Extron, or Crestron AV ecosystems.",
      "Knowledge of auditorium acoustics and stage lighting integration.",
    ],
  },
  {
    id: "datacenter-epc-engineer",
    title: "Data Centre & Electrical EPC Engineer",
    location: "Bengaluru, Karnataka",
    type: "Full-Time",
    summary:
      "We are looking for a skilled EPC Engineer to execute modular data centre builds, precision cooling, UPS/power distribution, earthing, and rooftop solar infrastructure projects.",
    requirements: [
      "Bachelor's Degree or Diploma in Electrical / Mechanical Engineering or related field.",
      "3–6 years of experience in data centre infrastructure, UPS systems, LT panels, or solar EPC.",
      "Strong understanding of electrical safety standards, load calculations, and site execution.",
      "Proficiency in BoM verification, vendor coordination, and progress reporting.",
      "Strong problem-solving and site leadership skills.",
    ],
    niceToHave: [
      "Experience with APC / Mitsubishi UPS, precision AC, and fire suppression systems.",
      "Knowledge of 100+ kWp commercial/institutional rooftop solar installations.",
    ],
  },
  {
    id: "service-support-engineer",
    title: "Service & Support Engineer",
    location: "Bengaluru, Karnataka",
    type: "Full-Time",
    summary:
      "We are seeking a proactive Service & Support Engineer to handle on-site troubleshooting, preventive maintenance, and SLA support for our enterprise, university, and PSU clients.",
    requirements: [
      "Diploma or Bachelor's Degree in IT, Electronics, or related field.",
      "2–3 years of experience in technical support, CCTV/networking, or field service engineering.",
      "Strong knowledge of desktop/server support, IP cameras, NVR/VMS, and basic networking.",
      "Hands-on troubleshooting and problem-solving skills.",
      "Ability to manage multiple service requests efficiently with clear client communication.",
    ],
    niceToHave: [
      "Experience in enterprise hardware servicing or AMC field support.",
      "Familiarity with ticketing workflows and SLA maintenance reporting.",
    ],
  },
  {
    id: "business-development-manager",
    title: "Business Development Manager",
    location: "Bengaluru, Karnataka",
    type: "Full-Time",
    summary:
      "Drive enterprise, PSU, and institutional client growth across IT infrastructure, Modular Data Centres, Smart AV, CCTV surveillance, and Solar EPC solutions.",
    requirements: [
      "Bachelor's Degree in Business, Engineering, or related discipline.",
      "4–8 years of B2B / Government / Institutional sales experience in IT & infrastructure solutions.",
      "Proven track record in client acquisition, GeM/tender participation, and key account management.",
      "Strong negotiation, proposal building, and presentation skills.",
      "Ability to collaborate closely with pre-sales and engineering delivery teams.",
    ],
    niceToHave: [
      "Existing relationships with Karnataka PSUs, universities, healthcare, or enterprise IT heads.",
      "Experience with turnkey EPC and OEM partner coordination.",
    ],
  },
  {
    id: "project-coordinator",
    title: "Project Coordinator – Operations & Logistics",
    location: "Bengaluru, Karnataka",
    type: "Full-Time",
    summary:
      "Coordinate end-to-end project procurement, OEM dispatch tracking, documentation, and site handover schedules across multiple active turnkey deployments.",
    requirements: [
      "Bachelor's Degree in any discipline.",
      "3–5 years of experience in Operations, Logistics, Supply Chain, or Project Coordination roles.",
      "Strong documentation, reporting, and vendor management skills.",
      "Good understanding of material dispatch, inventory tracking, and shipment coordination.",
      "Proficiency in Microsoft Excel and operational MIS reporting.",
    ],
    niceToHave: [
      "Experience in IT hardware, networking, or EPC project logistics.",
      "Familiarity with tender compliance paperwork and client handover dossiers.",
    ],
  },
  {
    id: "inside-sales-executive",
    title: "Inside Sales & Tender Executive",
    location: "Bengaluru, Karnataka",
    type: "Full-Time",
    summary:
      "Support our commercial team with tender tracking, OEM quote coordination, client follow-ups, and proposal preparation for enterprise and government opportunities.",
    requirements: [
      "Bachelor's Degree in Commerce, Business, IT, or related field.",
      "1–3 years of experience in inside sales, tender coordination, or B2B account support.",
      "Strong written and verbal communication skills.",
      "Proficiency in preparing quotations, BoQ sheets, and CRM/Excel trackers.",
      "Detail-oriented and organized approach to deadline-driven tender submissions.",
    ],
    niceToHave: [
      "Experience working with GeM portal, e-Procurement, and OEM partner portals.",
    ],
  },
];

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleOpenJob = (job: JobOpening) => {
    setSelectedJob(job);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedJob(null);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;

    const subject = `Job Application: ${selectedJob.title} - ${formData.name}`;
    const body = [
      `Role Applied For: ${selectedJob.title}`,
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `LinkedIn Profile URL: ${formData.linkedin || "N/A"}`,
      `Additional Notes / Resume Link: ${formData.notes || "Attached / Will share"}`,
    ].join("\n");

    setSubmitted(true);
    window.location.href = `mailto:${COMPANY_DETAILS.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildWhatsAppApplyUrl = () => {
    if (!selectedJob) return "#";
    const text = [
      `Hello New Link Technologies team,`,
      `I would like to apply for: ${selectedJob.title}`,
      formData.name ? `Name: ${formData.name}` : "",
      formData.phone ? `Phone: ${formData.phone}` : "",
      formData.email ? `Email: ${formData.email}` : "",
      formData.linkedin ? `LinkedIn: ${formData.linkedin}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/919535314141?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="relative bg-white text-[#0F172A] min-h-screen">
      {/* Dark top strip so transparent fixed Navbar stays crisp and readable */}
      <div className="h-20 sm:h-24 bg-[#0B1F3A] border-b border-white/10" />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container size="default">
          {!selectedJob ? (
            /* ============================================================ */
            /* MAIN CAREER OVERVIEW + CURRENT OPENINGS (2-COLUMN LAYOUT)    */
            /* ============================================================ */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Clean Title */}
              <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1F3A]/5 border border-[#0B1F3A]/15 text-[11px] font-mono font-bold uppercase tracking-wider text-[#0B1F3A]">
                  <Briefcase className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Bengaluru • Karnataka</span>
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-slate-700 tracking-tight">
                  Career
                </h1>
              </div>

              {/* Right Column: Intro, Why Work With Us, Current Openings */}
              <div className="lg:col-span-8 space-y-8">
                {/* Join the Family */}
                <div className="space-y-2.5">
                  <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#0F172A]">
                    Join the New Link Family
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Looking to build mission-critical enterprise IT, Modular Data Centres, Campus
                    Optical Fiber, Smart AV, and Solar EPC infrastructure? At New Link Technologies
                    Bangalore Pvt. Ltd., we empower our engineers and specialists to thrive in a
                    high-ownership, quality-driven environment.
                  </p>
                </div>

                {/* Why Work With Us? */}
                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#0F172A]">
                    Why Work With Us?
                  </h2>
                  <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    <p>
                      <strong className="text-[#0F172A]">Diverse Opportunities:</strong> Work across
                      Modular Data Centres, Campus Fiber Networks, Auditorium AV, CCTV Security, and
                      Solar EPC deployments.
                    </p>
                    <p>
                      <strong className="text-[#0F172A]">Inclusive Culture:</strong> Be part of a
                      collaborative engineering team delivering turnkey government, university, and
                      enterprise projects.
                    </p>
                    <p>
                      <strong className="text-[#0F172A]">Growth Potential:</strong> Gain hands-on
                      exposure to industry-leading OEM technologies and ISO 9001:2015 certified
                      practices.
                    </p>
                  </div>
                </div>

                {/* Current Openings Box */}
                <div className="rounded-2xl border border-slate-400/80 bg-white p-6 sm:p-8 shadow-xs space-y-4">
                  <div className="space-y-1">
                    <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#0F172A]">
                      Current Openings
                    </h2>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                      Click to Apply
                    </p>
                  </div>

                  <ul className="divide-y divide-slate-100">
                    {JOB_OPENINGS.map((job) => (
                      <li key={job.id}>
                        <button
                          type="button"
                          onClick={() => handleOpenJob(job)}
                          className="w-full text-left py-2.5 px-2 -mx-2 rounded-lg text-sm sm:text-base font-bold text-[#0F172A] hover:text-[#2563EB] hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                        >
                          <span>{job.title}</span>
                          <span className="text-xs font-mono font-semibold text-slate-400 group-hover:text-[#2563EB] shrink-0">
                            View &amp; Apply →
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Apply Email Line */}
                <p className="text-sm sm:text-base font-semibold text-[#0F172A]">
                  Apply at:{" "}
                  <a
                    href={`mailto:${COMPANY_DETAILS.contact.email}`}
                    className="text-[#2563EB] hover:underline font-bold"
                  >
                    {COMPANY_DETAILS.contact.email}
                  </a>
                </p>
              </div>
            </div>
          ) : (
            /* ============================================================ */
            /* SELECTED JOB DETAIL + 3-COLUMN APPLICATION FORM              */
            /* ============================================================ */
            <div className="space-y-8">
              {/* Top Breadcrumb + Title */}
              <div className="space-y-3 border-b border-slate-200 pb-6">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#0B1F3A] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Current Openings</span>
                </button>

                <div className="space-y-1">
                  <p className="text-xl sm:text-2xl font-bold font-heading text-slate-700">
                    Join Our Team
                  </p>
                  <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-[#0B1F3A]">
                    {selectedJob.title}
                  </h1>
                  <p className="text-xs font-mono text-slate-500">
                    {selectedJob.location} • {selectedJob.type}
                  </p>
                </div>
              </div>

              {/* 3-Column Job Spec + Application Form */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Column 1: About Company + Role Summary */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="space-y-2.5">
                    <h2 className="text-lg sm:text-xl font-bold font-heading text-[#0F172A]">
                      About the Company
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      New Link Technologies Bangalore Pvt. Ltd. is an ISO 9001:2015 certified turnkey
                      engineering and IT infrastructure integrator headquartered in Rajajinagar,
                      Bengaluru.
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      We partner with government agencies, public sector undertakings, universities,
                      healthcare institutes, and enterprises to deliver Modular Data Centres, Campus
                      Optical Fiber, Smart AV, CCTV Security, and Solar EPC infrastructure.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <h2 className="text-lg sm:text-xl font-bold font-heading text-[#0F172A]">
                      Role Summary
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {selectedJob.summary}
                    </p>
                  </div>
                </div>

                {/* Column 2: Requirements + Nice to Have */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="space-y-2.5">
                    <h2 className="text-lg sm:text-xl font-bold font-heading text-[#0F172A]">
                      Requirements
                    </h2>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
                      {selectedJob.requirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <h2 className="text-lg sm:text-xl font-bold font-heading text-[#0F172A]">
                      Nice to Have
                    </h2>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
                      {selectedJob.niceToHave.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Column 3: Application Form */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm space-y-4">
                  <h2 className="text-lg font-bold font-heading text-[#0B1F3A]">
                    Apply for this Role
                  </h2>

                  {submitted && (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        Your email draft has been opened to{" "}
                        <strong>{COMPANY_DETAILS.contact.email}</strong>. Please attach your resume
                        and send, or send directly via WhatsApp below.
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
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A] focus:ring-2 focus:ring-[#0B1F3A]/15"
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
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A] focus:ring-2 focus:ring-[#0B1F3A]/15"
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
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A] focus:ring-2 focus:ring-[#0B1F3A]/15"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Job Role
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={selectedJob.title}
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
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A] focus:ring-2 focus:ring-[#0B1F3A]/15"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Resume Link / Experience Summary
                      </label>
                      <textarea
                        rows={2}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Brief experience note or Google Drive resume link"
                        className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#0B1F3A] focus:ring-2 focus:ring-[#0B1F3A]/15"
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
                      href={buildWhatsAppApplyUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-slate-950 text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Apply via WhatsApp</span>
                    </a>
                    <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
                      <Mail className="w-3 h-3" />
                      <span>Or email CV to {COMPANY_DETAILS.contact.email}</span>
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
