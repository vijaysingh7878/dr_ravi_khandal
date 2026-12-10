import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Target,
  Eye,
  Sparkles,
  Award,
} from "lucide-react";
import { aboutContent, aboutPageContent, siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.brandName}`,
  description:
    "Learn about Rising India, our 360° digital marketing mission, vision, and dedicated team helping brands scale online.",
};

export default function AboutUsPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2241] via-[#0E2B52] to-[#07172E] text-white py-20 lg:py-24">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F25C05]/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FF8A3D]">
              <Sparkles className="w-3.5 h-3.5" />
              {aboutPageContent.eyebrow}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {aboutPageContent.headline}
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              {aboutPageContent.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Story + Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2241]">
                360° Digital Growth Built Around Your Brand
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                {aboutPageContent.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {aboutContent.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`rounded-2xl p-6 border ${
                    idx === 0
                      ? "bg-[#0B2241] text-white border-[#0B2241] shadow-lg"
                      : "bg-[#F8FAFC] text-[#0B2241] border-slate-200"
                  }`}
                >
                  <p className="text-4xl font-extrabold text-[#F25C05]">
                    {stat.value}
                  </p>
                  <p
                    className={`text-sm font-semibold mt-1 ${
                      idx === 0 ? "text-slate-200" : "text-slate-600"
                    }`}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Your Trusted Digital Marketing Ally */}
      <section className="py-16 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
              <Award className="w-3.5 h-3.5" />
              Core Expertise
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241]">
              {aboutPageContent.allyTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {aboutPageContent.allyTags.map((tag) => (
              <div
                key={tag}
                className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0B2241] shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-[#F25C05]" />
                {tag}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission & Our Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#0B2241] text-white rounded-2xl p-8 sm:p-10 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#F25C05] flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {aboutPageContent.mission.title}
              </h2>
              <p className="text-slate-300 leading-relaxed">
                {aboutPageContent.mission.body}
              </p>
            </div>

            <div className="bg-[#FFF3EB] border border-[#F25C05]/25 rounded-2xl p-8 sm:p-10 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#0B2241] flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241]">
                {aboutPageContent.vision.title}
              </h2>
              <p className="text-slate-700 leading-relaxed">
                {aboutPageContent.vision.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Transform CTA */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#F25C05] to-[#D94E00] text-white p-8 sm:p-12 shadow-xl shadow-[#F25C05]/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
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
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#07172E] text-white font-semibold px-7 py-3.5 rounded-lg shadow-lg transition-colors shrink-0"
            >
              Connect With Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
