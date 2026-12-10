import type { Metadata } from "next";
import Link from "next/link";
import {
  Search,
  Globe,
  Video,
  FileText,
  Share2,
  TrendingUp,
  ShieldCheck,
  Smartphone,
  ShoppingBag,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { detailedServices, siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `Services | ${siteConfig.brandName}`,
  description:
    "Explore Rising India's 360° digital marketing services: SEO, Web Development, Video Editing, Content Writing, Social Media, PPC, Brand Development, App Development, and E-Commerce.",
};

const iconMap = {
  Search,
  Globe,
  Video,
  FileText,
  Share2,
  TrendingUp,
  ShieldCheck,
  Smartphone,
  ShoppingBag,
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2241] via-[#0E2B52] to-[#07172E] text-white py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F25C05]/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FF8A3D]">
              360° Digital Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Full-Stack Digital Marketing &amp; Creative Solutions
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              From SEO and high-converting websites to viral video editing and ROI-focused ad campaigns, choose the services built to accelerate your brand.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {detailedServices.map((service) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Globe;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group bg-white rounded-2xl p-7 border border-slate-200 hover:border-[#F25C05] shadow-sm hover:shadow-xl hover:shadow-[#0B2241]/5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-13 h-13 rounded-xl bg-[#FFF3EB] text-[#F25C05] group-hover:bg-[#F25C05] group-hover:text-white flex items-center justify-center transition-colors mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-bold text-[#0B2241] group-hover:text-[#F25C05] transition-colors mb-3">
                      {service.title}
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2241] group-hover:text-[#F25C05] transition-colors">
                    View Service Details
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-2xl bg-[#0B2241] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Not sure which service fits your goals?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Book a free 30-minute consultation with our experts at {siteConfig.brandName} for a custom growth plan.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#F25C05] hover:bg-[#D94E00] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors shrink-0"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
