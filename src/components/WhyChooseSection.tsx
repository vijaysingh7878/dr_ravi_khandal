import { whyChooseContent } from "@/data/siteContent";
import {
  ClipboardList,
  Scan,
  ShieldCheck,
  Stethoscope,
  Zap,
} from "lucide-react";

const iconMap = {
  Stethoscope,
  Zap,
  ClipboardList,
  Scan,
  ShieldCheck,
};

export default function WhyChooseSection() {
  return (
    <section id="why-choose" className="relative overflow-hidden py-20 bg-white">
      <div className="pointer-events-none absolute -right-16 top-8 h-56 w-56 rounded-full bg-[#1F9D4A]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-[#0B3D8C]/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center space-y-5 mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C] leading-tight">
            {whyChooseContent.title}
          </h2>
          {whyChooseContent.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-slate-600 text-base sm:text-lg leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-6 gap-5">
          {whyChooseContent.points.map((point, index) => {
            const Icon = iconMap[point.icon as keyof typeof iconMap] ?? Stethoscope;
            const isLast = index === whyChooseContent.points.length - 1;
            const isFourth = index === 3;
            return (
              <article
                key={point.title}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FBFA] p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1F9D4A]/30 hover:bg-white hover:shadow-xl hover:shadow-[#0B3D8C]/8 xl:col-span-2 ${
                  isFourth ? "xl:col-start-2" : ""
                } ${isLast ? "sm:col-span-2 sm:max-w-[calc(50%-0.625rem)] sm:justify-self-center xl:col-span-2 xl:max-w-none xl:justify-self-stretch" : ""}`}
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#1F9D4A] to-[#0B3D8C] opacity-80" />
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F7EE] text-[#1F9D4A] transition-colors group-hover:bg-[#1F9D4A] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-extrabold tracking-[0.18em] text-[#0B3D8C]/35">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0B3D8C] leading-snug mb-3">
                  {point.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {point.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
