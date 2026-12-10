"use client";

import { useState, MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Search,
  Globe,
  Video,
  FileText,
  Share2,
  TrendingUp,
  ShieldCheck,
  Smartphone,
  ShoppingBag,
} from "lucide-react";
import { detailedServices, siteConfig } from "@/data/siteContent";

const serviceIconMap = {
  Search,
  Globe,
  Video,
  FileText,
  Share2,
  TrendingUp,
  ShieldCheck,
  Smartphone,
  ShoppingBag,
};

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Smoothly scroll to top whenever user clicks a link for the page they are already on
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    setServicesHovered(false);
    if (pathname === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="flex items-center gap-2 shrink-0"
          >
            <div className="relative h-10 w-28 sm:h-13 sm:w-36 lg:h-14 lg:w-40 overflow-hidden rounded-md">
              <Image
                src={siteConfig.logoPath}
                alt={`${siteConfig.brandName} Logo`}
                fill
                className="object-contain object-left mix-blend-multiply"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              className={`text-sm font-semibold transition-colors ${
                isActive("/")
                  ? "text-[#F25C05]"
                  : "text-[#0B2241] hover:text-[#F25C05]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about-us"
              onClick={(e) => handleNavClick(e, "/about-us")}
              className={`text-sm font-semibold transition-colors ${
                isActive("/about-us")
                  ? "text-[#F25C05]"
                  : "text-[#0B2241] hover:text-[#F25C05]"
              }`}
            >
              About Us
            </Link>

            {/* Services Hover Dropdown */}
            <div
              className="relative py-6"
              onMouseEnter={() => setServicesHovered(true)}
              onMouseLeave={() => setServicesHovered(false)}
            >
              <Link
                href="/services"
                onClick={(e) => handleNavClick(e, "/services")}
                className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                  isActive("/services") || servicesHovered
                    ? "text-[#F25C05]"
                    : "text-[#0B2241] hover:text-[#F25C05]"
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    servicesHovered ? "rotate-180 text-[#F25C05]" : ""
                  }`}
                />
              </Link>

              {/* Animated Mega Dropdown */}
              <div
                className={`absolute left-1/2 top-full -translate-x-1/2 w-[660px] pt-1 transition-all duration-300 ease-out origin-top ${
                  servicesHovered
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
                }`}
              >
                <div className="bg-white rounded-2xl shadow-2xl shadow-[#0B2241]/15 border border-slate-200/90 p-5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#F25C05]">
                        360° Digital Solutions
                      </p>
                      <p className="text-sm font-bold text-[#0B2241]">
                        Explore Our Specialized Services
                      </p>
                    </div>
                    <Link
                      href="/services"
                      onClick={(e) => handleNavClick(e, "/services")}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0B2241] hover:text-[#F25C05] transition-colors"
                    >
                      View All Services
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {detailedServices.map((service) => {
                      const Icon =
                        serviceIconMap[service.icon as keyof typeof serviceIconMap] ??
                        Globe;
                      const href = `/services/${service.slug}`;
                      return (
                        <Link
                          key={service.slug}
                          href={href}
                          onClick={(e) => handleNavClick(e, href)}
                          className="group flex items-start gap-3 rounded-xl p-3 hover:bg-[#FFF3EB] transition-all duration-200"
                        >
                          <div className="w-9 h-9 rounded-lg bg-[#F8FAFC] group-hover:bg-[#F25C05] text-[#0B2241] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#0B2241] group-hover:text-[#F25C05] transition-colors truncate">
                              {service.shortTitle}
                            </p>
                            <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-snug">
                              {service.tagline}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/blog"
              onClick={(e) => handleNavClick(e, "/blog")}
              className={`text-sm font-semibold transition-colors ${
                isActive("/blog")
                  ? "text-[#F25C05]"
                  : "text-[#0B2241] hover:text-[#F25C05]"
              }`}
            >
              Blog
            </Link>
          </nav>

          {/* Desktop CTA — Contact Us */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className="inline-flex items-center gap-2 bg-[#F25C05] hover:bg-[#D94E00] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm shadow-[#F25C05]/25 transition-all"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Quick Actions (Services + Contact) & Hamburger */}
          <div className="flex lg:hidden items-center gap-2 sm:gap-3">
            <Link
              href="/services"
              onClick={(e) => handleNavClick(e, "/services")}
              className={`text-xs sm:text-sm font-bold px-2.5 py-1.5 rounded-lg transition-colors ${
                isActive("/services")
                  ? "text-[#F25C05] bg-[#FFF3EB]"
                  : "text-[#0B2241] hover:text-[#F25C05]"
              }`}
            >
              Services
            </Link>
            <Link
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className="inline-flex items-center bg-[#F25C05] hover:bg-[#D94E00] text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg shadow-sm transition-colors"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center p-2 rounded-lg text-[#0B2241] hover:bg-slate-100 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-1.5 shadow-lg max-h-[80vh] overflow-y-auto">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-[#0B2241] hover:bg-[#FFF3EB] hover:text-[#F25C05] transition-colors"
          >
            Home
          </Link>

          <Link
            href="/about-us"
            onClick={(e) => handleNavClick(e, "/about-us")}
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-[#0B2241] hover:bg-[#FFF3EB] hover:text-[#F25C05] transition-colors"
          >
            About Us
          </Link>

          {/* Mobile Services Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-[#0B2241] hover:bg-[#FFF3EB] hover:text-[#F25C05] transition-colors"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileServicesOpen ? "rotate-180 text-[#F25C05]" : ""
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-[#F25C05]/30 ml-3 mt-1">
                <Link
                  href="/services"
                  onClick={(e) => handleNavClick(e, "/services")}
                  className="block px-3 py-2 rounded-md text-sm font-bold text-[#F25C05] hover:bg-[#FFF3EB]"
                >
                  All Services
                </Link>
                {detailedServices.map((service) => {
                  const href = `/services/${service.slug}`;
                  return (
                    <Link
                      key={service.slug}
                      href={href}
                      onClick={(e) => handleNavClick(e, href)}
                      className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-[#FFF3EB] hover:text-[#F25C05]"
                    >
                      {service.shortTitle}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/blog"
            onClick={(e) => handleNavClick(e, "/blog")}
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-[#0B2241] hover:bg-[#FFF3EB] hover:text-[#F25C05] transition-colors"
          >
            Blog
          </Link>

          <div className="pt-3">
            <Link
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F25C05] hover:bg-[#D94E00] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
