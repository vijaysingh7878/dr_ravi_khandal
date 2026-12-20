import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { specialties, siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `Specialties | ${siteConfig.brandName}`,
  description:
    "Laser proctology, laparoscopic surgery, and endoscopic procedures offered by Dr. Ravi Khandal in Jaipur.",
};

export default function SpecialtiesPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Specialties"
        title="Three connected areas of surgical care"
        description="Laser proctology, laparoscopic surgery, and endoscopic procedures sit together because many patients need a clear diagnosis before the right technique is chosen."
      />
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-6">
          {specialties.map((item) => (
            <article
              key={item.slug}
              className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col"
            >
              <h2 className="text-2xl font-extrabold text-[#0B3D8C]">{item.title}</h2>
              <p className="text-slate-600 mt-3 leading-relaxed">{item.summary}</p>
              <ul className="mt-5 space-y-2 flex-1">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#1F9D4A] shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={item.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#1F9D4A]"
              >
                Related treatment
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
