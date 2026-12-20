import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/data/siteContent";

export const metadata: Metadata = {
  title: `FAQs | ${siteConfig.brandName}`,
  description:
    "Answers about appointments, laser treatment, laparoscopy, colonoscopy, and clinic location in Jaipur.",
};

export default function FaqsPage() {
  return (
    <div>
      <PageBanner
        eyebrow="FAQs"
        title="Questions patients often ask"
        description="These answers are general. Your consultation remains the place for personal advice."
      />
      <FaqSection />
    </div>
  );
}
