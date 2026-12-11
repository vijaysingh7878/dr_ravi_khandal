import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactPopup from "@/components/ContactPopup";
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
  title: "Rising India | Digital Marketing & Growth Agency",
  description:
    "Take the fast lane to 1st page results with Rising India. Full-service digital marketing, SEO, web design & development, video editing, content writing, and PPC management.",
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
      <body className="min-h-screen flex flex-col bg-white text-[#0B2241] font-sans selection:bg-[#F25C05] selection:text-white">
        <TopBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ContactPopup />
        <WhatsAppButton />
        <MobileBottomTabBar />
      </body>
    </html>
  );
}