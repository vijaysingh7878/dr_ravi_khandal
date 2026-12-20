import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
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
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/data/siteContent";
import {
  getAllServiceSlugs,
  getCategoriesForTreatment,
  getRelatedTreatments,
  getTreatmentCategory,
  getTreatmentPage,
} from "@/data/treatmentCatalog";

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

export function generateStaticParams() {
  return getAllServiceSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getTreatmentCategory(slug);
  if (category) {
    return {
      title: `${category.title} | ${siteConfig.brandName}`,
      description: category.description,
    };
  }
  const service = getTreatmentPage(slug);
  if (!service) {
    return { title: `Treatment Not Found | ${siteConfig.brandName}` };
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
  const category = getTreatmentCategory(slug);

  if (category) {
    const Icon = iconMap[category.icon as keyof typeof iconMap] ?? Zap;
    return (
      <div>
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3D8C] via-[#0E3A75] to-[#072A63] text-white py-16 lg:py-20">
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1F9D4A]/20 blur-3xl" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#5FCF84] transition-colors mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Treatments
            </Link>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#5FCF84] mb-5">
              <Icon className="w-4 h-4" />
              Treatment category
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {category.title}
            </h1>
            <p className="mt-4 text-lg text-slate-300 leading-relaxed max-w-2xl">
              {category.description}
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {category.slug === "laser-treatment" ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item) => {
                  const page = getTreatmentPage(item.slug);
                  return (
                    <Link
                      key={`${category.slug}-${item.slug}`}
                      href={`/services/${item.slug}`}
                      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-[#1F9D4A] hover:shadow-xl hover:shadow-[#0B3D8C]/5 transition-all duration-300"
                    >
                      <div className="relative h-44 bg-[#F8FAFC]">
                        {item.imagePath && (
                          <Image
                            src={item.imagePath}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        )}
                      </div>
                      <div className="p-5">
                        <h2 className="text-lg font-bold text-[#0B3D8C] group-hover:text-[#1F9D4A] transition-colors leading-snug">
                          {item.title}
                        </h2>
                        {page?.description && (
                          <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                            {page.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.items.map((item) => {
                  const page = getTreatmentPage(item.slug);
                  return (
                    <Link
                      key={`${category.slug}-${item.slug}`}
                      href={`/services/${item.slug}`}
                      className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#1F9D4A] hover:shadow-lg transition-all"
                    >
                      <h2 className="text-lg font-bold text-[#0B3D8C] group-hover:text-[#1F9D4A] transition-colors">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {page?.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3D8C] group-hover:text-[#1F9D4A]">
                        View treatment
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }

  const service = getTreatmentPage(slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Zap;
  const parentCategories = getCategoriesForTreatment(service.slug);
  const primaryCategory = parentCategories[0];
  const otherServices = getRelatedTreatments(service.slug, 4);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3D8C] via-[#0E3A75] to-[#072A63] text-white py-20 lg:py-24">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1F9D4A]/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={primaryCategory ? `/services/${primaryCategory.slug}` : "/services"}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#5FCF84] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {primaryCategory ? primaryCategory.title : "All Treatments"}
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#5FCF84]">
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
                  href="/appointments"
                  className="inline-flex items-center gap-2 bg-[#1F9D4A] hover:bg-[#178A3E] text-white font-semibold px-7 py-3.5 rounded-lg shadow-lg shadow-[#1F9D4A]/30 transition-colors"
                >
                  Book Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5FCF84]">
                  Key Points
                </p>
                {service.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#1F9D4A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1F9D4A] bg-[#E8F7EE] px-3.5 py-1.5 rounded-full">
              Overview
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B3D8C]">
              Understanding {service.shortTitle}
            </h2>
            {service.overview.map((para) => (
              <p key={para} className="text-slate-600 leading-relaxed">
                {para}
              </p>
            ))}
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-7 space-y-3">
              <h3 className="text-xl font-bold text-[#0B3D8C]">Who it may help</h3>
              {service.whoItHelps.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#1F9D4A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#0B3D8C] mb-10">
            How care is planned
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.procedure.map((step, index) => (
              <div
                key={step.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0B3D8C] text-[#1F9D4A] font-extrabold text-sm mb-4">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-bold text-[#0B3D8C] mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#0B3D8C] mb-10">Recovery</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {service.recovery.map((item) => (
              <div
                key={item.title}
                className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-7"
              >
                <h3 className="text-xl font-bold text-[#0B3D8C] mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D8C]">
            Treatment FAQs
          </h2>
          {service.faqs.map((item) => (
            <div key={item.question} className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="font-bold text-[#0B3D8C]">{item.question}</h3>
              <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
          <p className="text-xs text-slate-500 pt-2">
            This page is general information and not a personal diagnosis. Suitability is decided after consultation with {siteConfig.doctorName}.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D8C]">
              Related treatments
            </h2>
            <Link href="/services" className="text-sm font-bold text-[#1F9D4A] hover:underline">
              View all treatments →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group bg-[#F8FAFC] border border-slate-200 hover:border-[#1F9D4A] rounded-xl p-5 transition-all"
              >
                <h3 className="font-bold text-[#0B3D8C] group-hover:text-[#1F9D4A] transition-colors">
                  {item.shortTitle}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{item.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
