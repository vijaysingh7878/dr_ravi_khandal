import { MapPin, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteContent";

export default function TopBar() {
  return (
    <div className="bg-[#0B3D8C] text-white/90 text-xs sm:text-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-4">
        <div className="flex items-center justify-center sm:justify-start gap-1.5 w-full sm:w-auto min-w-0">
          <MapPin className="w-3.5 h-3.5 text-[#1F9D4A] shrink-0" />
          <span className="truncate text-[11px] sm:text-xs lg:text-sm">
            {siteConfig.contact.address}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 shrink-0">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-1.5 hover:text-[#1F9D4A] transition-colors text-[11px] sm:text-xs lg:text-sm"
          >
            <Mail className="w-3.5 h-3.5 text-[#1F9D4A] shrink-0" />
            <span className="truncate max-w-[200px] sm:max-w-none">
              {siteConfig.contact.email}
            </span>
          </a>
          <a
            href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
            className="flex items-center gap-1.5 hover:text-[#1F9D4A] transition-colors font-medium text-[11px] sm:text-xs lg:text-sm"
          >
            <Phone className="w-3.5 h-3.5 text-[#1F9D4A] shrink-0" />
            <span>{siteConfig.contact.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}