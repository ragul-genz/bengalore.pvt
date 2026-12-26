import type { Metadata } from "next";
import { Container } from "@/components/common";

export const metadata: Metadata = {
  title: "Career",
  description: "Career opportunities at New Link Technologies Bangalore Pvt. Ltd.",
};

export default function CareersPage() {
  return (
    <div className="relative bg-white text-[#0F172A] min-h-screen">
      {/* Top dark strip for fixed transparent Navbar contrast */}
      <div className="h-20 sm:h-24 bg-[#0B1F3A] border-b border-white/10" />

      <section className="py-16 sm:py-24">
        <Container size="default">
          <div className="min-h-[45vh] flex flex-col items-center justify-center text-center space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-[#0B1F3A] tracking-tight">
              Career
            </h1>
            <p className="text-sm sm:text-base text-slate-500">
              Current openings will be updated soon.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
