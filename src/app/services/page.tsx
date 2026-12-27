
import PageBanner from "@/components/PageBanner";
import { siteConfig } from "@/data/siteContent";
import { treatmentCategories } from "@/data/treatmentCatalog";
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

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">

          {treatmentCategories.map((category) => {
            const Icon =
              iconMap[category.icon as keyof typeof iconMap] ?? Zap;

            return (
              <div
                key={category.slug}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
              >
                {/* Category Header */}
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">

                    {category.slug !== "laser-treatment" && (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F7EE] text-[#1F9D4A]">
                        <Icon className="h-5 w-5" />
                      </div>
                    )}

                    <div>
                      <h2 className="text-lg font-bold leading-snug text-[#0B3D8C] sm:text-xl">
                        {category.title}
                      </h2>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/services/${category.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0B3D8C] transition-colors hover:text-[#1F9D4A] sm:text-sm"
                  >
                    View All
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

{/* Treatment Cards */}
<div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

  {category.items.map((item) => (
    <Link
      key={`${category.slug}-${item.slug}`}
      href={`/services/${item.slug}`}
      className="group flex flex-col items-center rounded-md bg-white p-1.5 transition-all duration-200 hover:bg-[#F0FDF4]"
    >
      {/* Treatment Image */}
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-slate-100 sm:h-14 sm:w-14">
        {item.imagePath ? (
          <Image
            src={item.imagePath}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="56px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#1F9D4A]">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      {/* Treatment Title */}
      <div className="mt-1 w-full text-center">
        <h3 className="line-clamp-2 min-h-[26px] text-[10px] font-semibold leading-[13px] text-[#0B3D8C] transition-colors group-hover:text-[#1F9D4A] sm:text-[11px] sm:leading-[14px]">
          {item.title}
        </h3>
      </div>
    </Link>
  ))}

</div>


              </div>
            );
          })}

          {/* Appointment CTA */}
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0B3D8C] p-6 text-white sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <h3 className="text-xl font-extrabold sm:text-2xl">
                Not sure which treatment applies to you?
              </h3>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Book a consultation with {siteConfig.doctorName}.
                Examination comes before any procedure is advised.
              </p>
            </div>

            <Link
              href="/appointments"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#1F9D4A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#178A3E]"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}
