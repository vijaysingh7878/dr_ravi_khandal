import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactSection from "@/components/ContactSection";
import { appointmentSteps, siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `Appointments | ${siteConfig.brandName}`,
  description:
    "Book a consultation with Dr. Ravi Khandal at Shri Ganpati Hospital, Jhotwara, Jaipur.",
};

export default function AppointmentsPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Appointments"
        title="Request a consultation"
        description="Share your name, phone number, and main concern. The clinic will confirm timing. Call before visiting if you do not already have a slot."
      />
      <section className="py-16 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {appointmentSteps.map((item) => (
            <div key={item.step} className="bg-white rounded-2xl border border-slate-200 p-6">
              <span className="text-sm font-extrabold text-[#1F9D4A]">{item.step}</span>
              <h2 className="text-lg font-bold text-[#0B3D8C] mt-2">{item.title}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <ContactSection autoScrollToForm />
    </div>
  );
}
