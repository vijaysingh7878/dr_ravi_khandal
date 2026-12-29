import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Target,
  Eye,
  MapPin,
} from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { aboutPageContent, siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `About Doctor | ${siteConfig.brandName}`,
  description:
    "Learn about Dr. Ravi Khandal, laser, laparoscopic and endoscopic surgical care at Shri Ganpati Hospital, Jhotwara, Jaipur.",
};

export default function AboutUsPage() {
  return (
    <div>
      <PageBanner
        eyebrow={aboutPageContent.eyebrow}
        title={aboutPageContent.headline}
        description={aboutPageContent.intro}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1F9D4A] bg-[#E8F7EE] px-3.5 py-1.5 rounded-full">
                Doctor Profile
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C]">
                Consultation, diagnosis, and a clear treatment plan
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                {aboutPageContent.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl p-6 bg-[#0B3D8C] text-white shadow-lg">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5FCF84]">
                  Clinic
                </p>
                <p className="text-lg font-extrabold mt-2">{siteConfig.doctorName}</p>
                <p className="text-sm text-slate-300 mt-1">
                    <a href={"https://share.google/PM3LDfMY2Z1sBTJiz"} target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">{siteConfig.specialty}</a>
                 
                </p>
                <div className="mt-4 flex items-start gap-2 text-sm text-slate-200">
                  <MapPin className="w-4 h-4 text-[#1F9D4A] shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.address}</span>
                </div>
              </div>
              <div className="rounded-2xl p-6 bg-[#F8FAFC] border border-slate-200">
                <p className="text-sm font-semibold text-slate-600">
                  Appointment phone
                </p>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="text-xl font-extrabold text-[#1F9D4A] mt-1 block"
                >
                  {siteConfig.contact.phone}
                </a>
                <p className="text-sm text-slate-600 mt-3">
                  {siteConfig.contact.timingsNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D8C]">
              {aboutPageContent.allyTitle}
            </h2>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {aboutPageContent.allyTags.map((tag) => (
              <div
                key={tag}
                className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0B3D8C] shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-[#1F9D4A]" />
                {tag}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#0B3D8C] text-white rounded-2xl p-8 sm:p-10 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1F9D4A] flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {aboutPageContent.mission.title}
              </h2>
              <p className="text-slate-300 leading-relaxed">
                {aboutPageContent.mission.body}
              </p>
            </div>
            <div className="bg-[#E8F7EE] border border-[#1F9D4A]/25 rounded-2xl p-8 sm:p-10 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#0B3D8C] flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D8C]">
                {aboutPageContent.vision.title}
              </h2>
              <p className="text-slate-700 leading-relaxed">
                {aboutPageContent.vision.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#1F9D4A] to-[#178A3E] text-white p-8 sm:p-12 shadow-xl shadow-[#1F9D4A]/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-white/80">
                {aboutPageContent.cta.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                {aboutPageContent.cta.title}
              </h2>
              <p className="text-white/90 text-base">
                {aboutPageContent.cta.subtitle}
              </p>
            </div>
            <Link
              href="/appointments"
              className="inline-flex items-center gap-2 bg-[#0B3D8C] hover:bg-[#072A63] text-white font-semibold px-7 py-3.5 rounded-lg shadow-lg transition-colors shrink-0"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
