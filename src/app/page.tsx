import HeroSection from "@/components/HeroSection";
import AboutStatsSection from "@/components/AboutStatsSection";
import ServicesSection from "@/components/ServicesSection";
import MissionAndCtaSection from "@/components/MissionAndCtaSection";
import ReviewsSection from "@/components/ReviewsSection";
import ClientsAndExpertsSection from "@/components/ClientsAndExpertsSection";
import FaqSection from "@/components/FaqSection";
import GoogleProfileSection from "@/components/GoogleProfileSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutStatsSection />
      <ServicesSection />
      <MissionAndCtaSection />
      <ReviewsSection />
      <ClientsAndExpertsSection />
      <FaqSection />
      <GoogleProfileSection />
      <ContactSection />
    </>
  );
}