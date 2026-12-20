import HeroSection from "@/components/HeroSection";
import AboutStatsSection from "@/components/AboutStatsSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import ReviewsSection from "@/components/ReviewsSection";
import ClientsAndExpertsSection from "@/components/ClientsAndExpertsSection";
import FaqSection from "@/components/FaqSection";
import GoogleProfileSection from "@/components/GoogleProfileSection";
import ContactSection from "@/components/ContactSection";
import ContactPopup from "@/components/ContactPopup";

export default function Home() {
  return (
    <>
      <ContactPopup />
      <HeroSection />
      <AboutStatsSection />
      <ServicesSection />
      <WhyChooseSection />
      <ReviewsSection />
      <ClientsAndExpertsSection />
      <FaqSection />
      <GoogleProfileSection />
      <ContactSection />
    </>
  );
}