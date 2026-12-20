import PageBanner from "@/components/PageBanner";
import { siteConfig } from "@/data/siteContent";
import { getTreatmentPage, treatmentCategories } from "@/data/treatmentCatalog";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CircleDot,
  GitBranch,
  Microscope,
  Scan,
  ScanSearch,
  ShieldCheck,
  Siren,
  Zap,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: `Treatments | ${siteConfig.brandName}`,
  description:
    "Laser treatment, proctology, laparoscopic surgery, minor and general surgery, varicose veins care, and emergency surgical care with Dr. Ravi Khandal in Jaipur.",
};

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

export default function ServicesPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Treatments"
        title="Specialized Surgical Treatments in Jaipur"
        description="Each category lists the related treatments. Open a treatment page for the condition, who may benefit, how care is planned, and what recovery usually involves. Suitability is confirmed only after consultation."
      />

      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {treatmentCategories.map((category) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap] ?? Zap;
            return (
              <div
                key={category.slug}
                className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                  <div className="flex items-start gap-4">
                    {category.slug !== "laser-treatment" && (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F7EE] text-[#1F9D4A]">
                        <Icon className="h-6 w-6" />
                      </div>
                    )}
                    <div>
                      <h2 className="text-2xl font-extrabold text-[#0B3D8C]">
                        {category.title}
                      </h2>
                      <p className="mt-1 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/services/${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3D8C] hover:text-[#1F9D4A] shrink-0"
                  >
                    View category
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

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
                            <h3 className="text-lg font-bold text-[#0B3D8C] group-hover:text-[#1F9D4A] transition-colors leading-snug">
                              {item.title}
                            </h3>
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
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {category.items.map((item) => {
                      const page = getTreatmentPage(item.slug);
                      return (
                        <Link
                          key={`${category.slug}-${item.slug}`}
                          href={`/services/${item.slug}`}
                          className="group rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-4 hover:border-[#1F9D4A] hover:bg-[#E8F7EE] transition-all"
                        >
                          <p className="font-bold text-[#0B3D8C] group-hover:text-[#1F9D4A] transition-colors">
                            {item.title}
                          </p>
                          {page?.tagline && (
                            <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                              {page.tagline}
                            </p>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <div className="rounded-2xl bg-[#0B3D8C] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Not sure which treatment applies to you?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Book a consultation with {siteConfig.doctorName}. Examination comes before any procedure is advised.
              </p>
            </div>
            <Link
              href="/appointments"
              className="inline-flex items-center gap-2 bg-[#1F9D4A] hover:bg-[#178A3E] text-white font-semibold px-7 py-3.5 rounded-lg transition-colors shrink-0"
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
