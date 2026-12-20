import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { conditionsTreated, siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `Conditions Treated | ${siteConfig.brandName}`,
  description:
    "Conditions assessed by Dr. Ravi Khandal including piles, fissure, fistula, hernia, gallstones, and appendicitis.",
};

export default function ConditionsPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Conditions Treated"
        title="Symptoms that commonly lead to a surgical consultation"
        description="This list helps you recognise common problems. It is not a diagnosis. Seek emergency care for severe pain, heavy bleeding, or vomiting."
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {conditionsTreated.map((condition) => (
            <article
              key={condition.slug}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 flex flex-col"
            >
              <h2 className="text-xl font-extrabold text-[#0B3D8C]">{condition.title}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                {condition.summary}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {condition.symptoms.map((symptom) => (
                  <span
                    key={symptom}
                    className="text-[11px] font-semibold bg-white border border-slate-200 rounded-full px-2.5 py-1 text-[#0B3D8C]"
                  >
                    {symptom}
                  </span>
                ))}
              </div>
              <Link
                href={condition.treatmentHref}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1F9D4A]"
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
