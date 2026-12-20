import { siteConfig } from "@/data/siteContent";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Doctor" },
  { href: "/services", label: "Treatments" },
  { href: "/appointments", label: "Appointments" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Health Blogs" },
  { href: "/contact", label: "Contact Us" },
  {
    href: siteConfig.googleProfileUrl,
    label: "Google Profile",
    target: "_blank",
  },
];

const quickLinkSplit = Math.ceil(quickLinks.length / 2);
const quickLinkColumns = [
  quickLinks.slice(0, quickLinkSplit),
  quickLinks.slice(quickLinkSplit),
];

export default function Footer() {
  return (
    <footer className="bg-[#0B3D8C] text-slate-300 border-t border-white/10 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 bg-white rounded-xl p-2.5 shadow-sm max-w-full"
            >
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0">
                <Image
                  src={siteConfig.logoPath}
                  alt={`${siteConfig.doctorName} Logo`}
                  fill
                  className="object-contain"
                  sizes="64px"
                />
              </div>
              <div className="min-w-0 leading-tight pr-1">
                <p className="text-sm sm:text-base font-extrabold tracking-wide uppercase text-[#0B3D8C]">
                  {siteConfig.doctorName}
                </p>
                <p className="text-[7px] sm:text-[8px] font-semibold tracking-[0.06em] text-[#1F9D4A] uppercase mt-0.5">
                  {siteConfig.specialty}
                </p>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {siteConfig.doctorName} provides laser, laparoscopic, and endoscopic surgical consultations at Shri Ganpati Hospital, Jhotwara, Jaipur.
            </p>
          </div>

          {/* Quick Links split across the old Treatments column */}
          <div className="col-span-2">
            <h3 className="text-white font-bold text-base mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-x-6">
              {quickLinkColumns.map((column) => (
                <ul key={column[0].href} className="space-y-2.5 text-sm">
                  {column.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        target={link.target}
                        rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
                        className="hover:text-[#1F9D4A] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1 min-w-0">
            <h3 className="text-white font-bold text-base mb-4">Contact Info</h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#1F9D4A] shrink-0 mt-0.5" />
                <span className="break-words">{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1F9D4A] shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-[#1F9D4A] transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#1F9D4A] shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="hover:text-[#1F9D4A] transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="text-[11px] sm:text-xs text-slate-400 pt-1">
                Appointment / Clinic: {siteConfig.contact.phone}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 {siteConfig.doctorName}. All rights reserved.</p>
          <p>Educational content only. Not a substitute for consultation.</p>
        </div>
      </div>
    </footer>
  );
}
