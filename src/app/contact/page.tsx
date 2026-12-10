import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import { siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.brandName}`,
  description:
    "Contact Rising India for a free 30-minute digital marketing strategy call, SEO audit, website quote, or video editing proposal.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2241] via-[#0E2B52] to-[#07172E] text-white py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F25C05]/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block bg-white/10 border border-white/15 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#FF8A3D]">
              Contact Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Let&apos;s Scale Your Brand Together
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Reach out to {siteConfig.brandName} for SEO, Web Development, Video Editing, Content Writing, Social Media, or PPC campaigns.
            </p>
          </div>
        </div>
      </section>

      <ContactSection autoScrollToForm />
    </div>
  );
}
