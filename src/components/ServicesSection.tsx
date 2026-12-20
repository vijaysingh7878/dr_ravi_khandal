import Link from "next/link";
import {
  Zap,
  Activity,
  GitBranch,
  ShieldCheck,
  Scan,
  CircleDot,
  AlertCircle,
  ScanSearch,
  Microscope,
  Siren,
  ArrowUpRight,
} from "lucide-react";
import { servicesContent } from "@/data/siteContent";

const iconMap = {
  Zap,
  Activity,
  GitBranch,
  ShieldCheck,
  Scan,
  CircleDot,
  AlertCircle,
  ScanSearch,
  Microscope,
  Siren,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1F9D4A] bg-[#E8F7EE] px-3.5 py-1.5 rounded-full">
            {servicesContent.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C]">
            {servicesContent.title}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {servicesContent.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesContent.items.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Zap;
            return (
              <Link
                key={service.id}
                href={service.href}
                className="group bg-white rounded-2xl p-7 border border-slate-200 hover:border-[#1F9D4A] shadow-sm hover:shadow-xl hover:shadow-[#0B3D8C]/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-13 h-13 rounded-xl bg-[#E8F7EE] text-[#1F9D4A] group-hover:bg-[#1F9D4A] group-hover:text-white flex items-center justify-center transition-colors mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B3D8C] mb-3 group-hover:text-[#1F9D4A] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3D8C] group-hover:text-[#1F9D4A] transition-colors">
                  View treatment
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-[#0B3D8C] hover:bg-[#1A5099] text-white text-sm font-semibold px-7 py-3.5 rounded-lg transition-colors"
          >
            View All Treatments
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
