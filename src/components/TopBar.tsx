import { MapPin, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteContent";

export default function TopBar() {
  return (
    <div className="bg-[#0B2241] text-white/90 text-xs sm:text-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <MapPin className="w-3.5 h-3.5 text-[#F25C05] shrink-0" />
          <span className="truncate">{siteConfig.contact.address}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-1.5 hover:text-[#F25C05] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#F25C05]" />
            <span>{siteConfig.contact.email}</span>
          </a>
          <a
            href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
            className="flex items-center gap-1.5 hover:text-[#F25C05] transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5 text-[#F25C05]" />
            <span>{siteConfig.contact.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
