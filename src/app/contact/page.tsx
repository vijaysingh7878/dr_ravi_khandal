import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactSection from "@/components/ContactSection";
import { siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.brandName}`,
  description:
    "Contact Dr. Ravi Khandal at Shri Ganpati Hospital, Jhotwara, Jaipur for appointments and clinic enquiries.",
};

export default function ContactPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Contact Us"
        title="Reach the clinic for appointments and enquiries"
        description="Call, WhatsApp, email, or send the form. For severe pain, heavy bleeding, or vomiting, seek emergency care rather than waiting for a routine reply."
      />
      <ContactSection autoScrollToForm />
    </div>
  );
}
