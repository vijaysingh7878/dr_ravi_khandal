import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
// Uncomment to re-enable the auto appointment popup:
// import ContactPopup from "@/components/ContactPopup";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileBottomTabBar from "@/components/MobileBottomTabBar";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dr. Ravi Khandal | Laser & Endoscopic Surgery in Jaipur",
  description:
    "Consult Dr. Ravi Khandal in Jaipur for laser piles, laparoscopic surgery, and endoscopic procedures at Shri Ganpati Hospital, Jhotwara.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#0B3D8C] font-sans selection:bg-[#1F9D4A] selection:text-white">
        <TopBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Uncomment to re-enable the auto appointment popup:
        <ContactPopup />
        */}
        <WhatsAppButton />
        <MobileBottomTabBar />
      </body>
    </html>
  );
}