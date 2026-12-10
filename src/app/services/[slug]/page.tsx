import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { detailedServices, siteConfig } from "@/data/siteContent";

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

export function generateStaticParams() {
  return detailedServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = detailedServices.find((s) => s.slug === slug);
  if (!service) {
    return { title: `Service Not Found | ${siteConfig.brandName}` };
  }
  return {
    title: `${service.title} | ${siteConfig.brandName}`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = detailedServices.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Globe;
  const otherServices = detailedServices.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2241] via-[#0E2B52] to-[#07172E] text-white py-20 lg:py-24">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F25C05]/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#FF8A3D] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Services
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FF8A3D]">
                <Icon className="w-4 h-4" />
                {service.shortTitle}
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
                {service.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#F25C05] hover:bg-[#D94E00] text-white font-semibold px-7 py-3.5 rounded-lg shadow-lg shadow-[#F25C05]/30 transition-colors"
                >
                  Request Custom Proposal
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF8A3D]">
                  Key Highlights
                </p>
                {service.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#F25C05] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
              Deliverables
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2241]">
              What You Get With {service.shortTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {service.deliverables.map((item) => (
              <div
                key={item.title}
                className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-7 hover:border-[#F25C05] transition-colors"
              >
                <h3 className="text-xl font-bold text-[#0B2241] mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2241]">
              Our 4-Step Execution Framework
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0B2241] text-[#F25C05] font-extrabold text-sm mb-4">
                  {step.step}
                </span>
                <h3 className="text-lg font-bold text-[#0B2241] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Other Services + CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F25C05]">
                More From {siteConfig.brandName}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-1">
                Explore Related Services
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-bold text-[#F25C05] hover:underline"
            >
              View All Services →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group bg-[#F8FAFC] border border-slate-200 hover:border-[#F25C05] rounded-xl p-5 transition-all"
              >
                <h3 className="font-bold text-[#0B2241] group-hover:text-[#F25C05] transition-colors">
                  {item.shortTitle}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">
                  {item.tagline}
                </p>
              </Link>
            ))}
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#F25C05] to-[#D94E00] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Ready to get started with {service.shortTitle}?
              </h3>
              <p className="text-white/90 text-sm sm:text-base">
                Speak directly with our specialists and receive a free strategy audit for your business.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#07172E] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors shrink-0"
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
