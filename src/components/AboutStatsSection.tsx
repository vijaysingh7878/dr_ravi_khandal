import { aboutContent } from "@/data/siteContent";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutStatsSection() {
  return (
    <section id="about" className="relative overflow-hidden py-20 bg-[#F6FAF8]">
      <div className="pointer-events-none absolute -right-16 top-10 h-64 w-64 rounded-full bg-[#1F9D4A]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-[#0B3D8C]/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1F9D4A] bg-white border border-[#1F9D4A]/15 px-3.5 py-1.5 rounded-full shadow-sm">
              {aboutContent.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C] leading-tight">
              {aboutContent.title}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {aboutContent.description}
            </p>
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 rounded-full bg-[#1F9D4A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#178A3E] transition-colors"
            >
              Read the doctor profile
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] bg-white p-[1px] shadow-[0_24px_60px_-28px_rgba(11,61,140,0.45)]">
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-[#1F9D4A]/70 via-[#0B3D8C]/20 to-[#0B3D8C]/60" />
              <div className="relative overflow-hidden rounded-[27px] bg-white">
                <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-[#1F9D4A] to-[#0B3D8C]" />
                <ul className="space-y-3 p-5 sm:p-6 pl-6 sm:pl-7">
                  {aboutContent.profilePoints.map((point) => (
                    <h3
                      key={point}
                      className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-[#F8FBFA] px-4 py-4 transition-all duration-200 hover:border-[#1F9D4A]/25 hover:bg-white hover:shadow-md"
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F7EE] ring-4 ring-white"
                        aria-hidden="true"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-[#1F9D4A] group-hover:scale-110 transition-transform" />
                      </span>
                      <span className="text-[15px] sm:text-base font-bold text-[#0B3D8C] leading-snug">
                        {point}
                      </span>
                    </h3>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
