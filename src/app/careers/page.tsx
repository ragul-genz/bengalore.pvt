import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Mail, Phone, MapPin, ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/common";
import { COMPANY_DETAILS } from "@/data/company";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Careers at New Link Technologies Bangalore Pvt. Ltd. Connect with our team in Bengaluru for engineering, technical, and project delivery opportunities.",
};

export default function CareersPage() {
  const whatsappUrl = `https://wa.me/919535314141?text=${encodeURIComponent(
    "Hello New Link Technologies team, I would like to inquire about career opportunities and share my resume."
  )}`;

  return (
    <div className="relative bg-[#F8FAFC] text-[#0F172A] min-h-screen">
      {/* Header Section */}
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-[#0B1F3A] text-white border-b border-white/10">
        <Container size="default">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-wider text-slate-200">
              <Briefcase className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Careers • Bengaluru</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight text-white">
              Join New Link Technologies
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We deliver enterprise IT, modular data centres, campus optical fiber, smart audio-visual,
              and solar EPC infrastructure across Karnataka and India. If you are passionate about
              engineering and turnkey project delivery, we would love to hear from you.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left: General Application Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#DC2626]">
                  Applications Open
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#0F172A]">
                  Share Your Resume With Us
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  We welcome applications from Network &amp; Fiber Engineers, AV &amp; Security Technicians,
                  Electrical &amp; Solar Site Engineers, and Project Coordinators. Send your updated CV
                  directly to our leadership team and we will reach out when a matching role opens.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`mailto:${COMPANY_DETAILS.contact.email}?subject=${encodeURIComponent(
                    "Career Application - New Link Technologies"
                  )}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1F3A] hover:bg-[#142B4A] text-white text-sm font-bold transition-all shadow-md"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Resume via Email</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-slate-950 text-sm font-bold transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Connect on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right: Direct HR / Office Details */}
            <div className="lg:col-span-5 bg-[#0B1F3A] text-white rounded-3xl border border-[#142B4A] p-6 sm:p-8 shadow-xl space-y-5">
              <h3 className="text-lg font-bold font-heading text-white">
                Recruitment &amp; Office Contact
              </h3>

              <div className="space-y-4 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Official Email
                    </p>
                    {COMPANY_DETAILS.contact.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="block font-medium text-white hover:text-blue-300 transition-colors break-all"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Phone
                    </p>
                    {COMPANY_DETAILS.contact.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={`tel:${phone.raw}`}
                        className="block font-medium text-white hover:text-blue-300 transition-colors"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Headquarters
                    </p>
                    <p className="text-slate-200 leading-relaxed">
                      {COMPANY_DETAILS.contact.address.full}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-blue-300 hover:text-white transition-colors"
                >
                  <span>Visit Contact Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
