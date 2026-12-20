"use client";

import { MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteContent";

const tabs = [
  { href: "/", label: "Home", icon: "/images/tab-home.png" },
  { href: "/about-us", label: "Doctor", icon: "/images/tab-doctor-v2.png" },
  { href: "/services", label: "Treatments", icon: "/images/tab-treatments.png" },
  { href: "/blog", label: "Blogs", icon: "/images/tab-blogs.png" },
] as const;

export default function MobileBottomTabBar() {
  const pathname = usePathname();
  const digitsOnly = siteConfig.contact.phone.replace(/\D/g, "");
  const message = encodeURIComponent(
    `Hi ${siteConfig.doctorName}! I would like to book an appointment / know more about laser & endoscopic surgery.`
  );
  const whatsappUrl = `https://wa.me/${digitsOnly}?text=${message}`;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleTabClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderTab = (href: string, label: string, icon: string) => {
    const active = isActive(href);
    return (
      <Link
        href={href}
        onClick={(e) => handleTabClick(e, href)}
        className="group relative flex flex-col items-center justify-center h-full gap-1 select-none"
      >
        <span
          className={`relative flex items-center justify-center w-8 h-8 rounded-full overflow-hidden transition-all duration-300 ease-out ${
            active
              ? "ring-2 ring-[#1F9D4A] shadow-md shadow-[#1F9D4A]/40 -translate-y-0.5"
              : "group-hover:scale-105"
          }`}
        >
          <Image
            src={icon}
            alt=""
            width={32}
            height={32}
            className="h-full w-full object-contain"
          />
        </span>

        <span
          className={`text-[10px] tracking-tight leading-none transition-colors duration-300 ${
            active
              ? "font-extrabold text-[#1F9D4A]"
              : "font-semibold text-[#0B3D8C]/60 group-hover:text-[#0B3D8C]"
          }`}
        >
          {label}
        </span>

        <span
          className={`h-1 w-1 rounded-full bg-[#1F9D4A] transition-all duration-300 ${
            active ? "opacity-100 scale-100" : "opacity-0 scale-0"
          }`}
        />
      </Link>
    );
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-3.5 left-3.5 right-3.5 z-50 rounded-[24px] bg-gradient-to-r from-[#FFF5EE]/85 via-white/85 to-[#FFF5EE]/85 backdrop-blur-2xl border border-[#1F9D4A]/20 shadow-[0_12px_36px_rgba(11,34,65,0.16)]"
    >
      <div className="grid grid-cols-5 items-center h-[68px] px-1.5">
        {renderTab(tabs[0].href, tabs[0].label, tabs[0].icon)}
        {renderTab(tabs[1].href, tabs[1].label, tabs[1].icon)}

        {/* Center Elevated WhatsApp Button */}
        <div className="flex flex-col items-center justify-end -mt-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with ${siteConfig.doctorName} on WhatsApp`}
            className="relative flex items-center justify-center w-13 h-13 rounded-full bg-gradient-to-tr from-[#1EBE5D] to-[#25D366] text-white shadow-lg shadow-[#25D366]/45 ring-4 ring-white/90 active:scale-95 transition-transform"
          >
            <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping" />
            <svg
              viewBox="0 0 32 32"
              fill="currentColor"
              className="relative w-6.5 h-6.5"
              aria-hidden="true"
            >
              <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.33.244-.73.244-1.088 0-.058 0-.144-.03-.215-.1-.172-2.434-1.39-2.678-1.39zm-2.908 7.593c-1.747 0-3.48-.53-4.942-1.49L7.793 24.41l1.132-3.337a8.955 8.955 0 0 1-1.72-5.272c0-4.955 4.04-8.995 8.997-8.995S25.2 10.845 25.2 15.8c0 4.958-4.04 8.998-8.998 8.998zm0-19.798c-5.96 0-10.8 4.842-10.8 10.8 0 1.964.53 3.898 1.546 5.574L5 27.176l5.974-1.92a10.807 10.807 0 0 0 16.03-9.455c0-5.958-4.842-10.8-10.802-10.8z" />
            </svg>
          </a>
          <span className="text-[10px] font-bold text-[#1EBE5D] mt-1">
            WhatsApp
          </span>
        </div>

        {renderTab(tabs[2].href, tabs[2].label, tabs[2].icon)}
        {renderTab(tabs[3].href, tabs[3].label, tabs[3].icon)}
      </div>
    </nav>
  );
}
