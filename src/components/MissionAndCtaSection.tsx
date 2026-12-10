import Link from "next/link";
import { Target, GraduationCap, Handshake, ArrowRight } from "lucide-react";
import { missionContent, siteConfig } from "@/data/siteContent";

export default function MissionAndCtaSection() {
  return (
    <section id="mission" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Mission + Course Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-[#0B2241] text-white rounded-2xl p-8 sm:p-10 shadow-xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#F25C05] flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {missionContent.missionTitle}
              </h2>
              <p className="text-slate-300 leading-relaxed text-base">
                {missionContent.missionBody}
              </p>
            </div>
            <div className="pt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF8A3D] hover:text-white transition-colors"
              >
                Start Your Growth Journey
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="bg-[#FFF3EB] border border-[#F25C05]/20 rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#0B2241] flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241]">
                {missionContent.courseTitle}
              </h3>
              <p className="text-slate-700 leading-relaxed text-base">
                {missionContent.courseBody}
              </p>
            </div>
            <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm font-bold text-[#0B2241]">
                Course Helpline:{" "}
                <a
                  href={`tel:${siteConfig.contact.coursePhone.replace(/[^+\d]/g, "")}`}
                  className="text-[#F25C05] hover:underline"
                >
                  {siteConfig.contact.coursePhone}
                </a>
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#153560] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Enroll Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Wanna Work With Us Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#F25C05] to-[#D94E00] text-white p-8 sm:p-12 shadow-xl shadow-[#F25C05]/20">
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 bg-white/15 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Handshake className="w-4 h-4" />
                Let&apos;s Collaborate
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                {missionContent.ctaTitle}
              </h3>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                {missionContent.ctaBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#07172E] text-white font-semibold px-6 py-3.5 rounded-lg shadow-lg transition-colors"
              >
                Contact Us Today
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
