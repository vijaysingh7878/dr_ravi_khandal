import Link from "next/link";
import {
  Share2,
  Globe,
  Search,
  FileText,
  ShieldCheck,
  TrendingUp,
  Video,
  Smartphone,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";
import { servicesContent } from "@/data/siteContent";

const iconMap = {
  Share2,
  Globe,
  Search,
  FileText,
  ShieldCheck,
  TrendingUp,
  Video,
  Smartphone,
  ShoppingBag,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
            {servicesContent.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2241]">
            {servicesContent.title}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {servicesContent.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesContent.items.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Globe;
            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-2xl p-7 border border-slate-200 hover:border-[#F25C05] shadow-sm hover:shadow-xl hover:shadow-[#0B2241]/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-13 h-13 rounded-xl bg-[#FFF3EB] text-[#F25C05] group-hover:bg-[#F25C05] group-hover:text-white flex items-center justify-center transition-colors mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B2241] mb-3 group-hover:text-[#F25C05] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2241] group-hover:text-[#F25C05] transition-colors">
                  Explore Service
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#153560] text-white text-sm font-semibold px-7 py-3.5 rounded-lg transition-colors"
          >
            View All 9 Digital Services
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
