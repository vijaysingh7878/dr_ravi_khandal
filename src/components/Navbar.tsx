"use client";

import { siteConfig } from "@/data/siteContent";
import { treatmentCategories } from "@/data/treatmentCatalog";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  HeartPulse,
  HelpCircle,
  Menu,
  Phone,
  Star,
  Stethoscope,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MouseEvent, useEffect, useRef, useState } from "react";

const patientResourceLinks: {
  label: string;
  href: string;
  icon: typeof Star;
  target?: "_blank";
}[] = [
  { label: "Conditions Treated", href: "/conditions", icon: HeartPulse },
  { label: "Specialties", href: "/specialties", icon: Stethoscope },
  { label: "FAQs", href: "/faqs", icon: HelpCircle },
  { label: "Appointments", href: "/appointments", icon: Phone },
  { label: "Patient Reviews", href: "https://www.google.com/maps/place/Dr.+Ravi+Khandal+-+Laser+Piles+%26+Laparoscopic+Surgeon+Jaipur/@26.9494611,75.70891,17z/data=!4m18!1m9!3m8!1s0x396c1387b4e5a1c1:0x6523dea470c9e6c2!2sDr.+Ravi+Khandal+-+Laser+Piles+%26+Laparoscopic+Surgeon+Jaipur!8m2!3d26.9494611!4d75.7114849!9m1!1b1!16s%2Fg%2F11w3lsfp68!3m7!1s0x396c1387b4e5a1c1:0x6523dea470c9e6c2!8m2!3d26.9494611!4d75.7114849!9m1!1b1!16s%2Fg%2F11w3lsfp68?hl=en-GB&authuser=0&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D", target: "_blank", icon: Star },
  { label: "Health Blogs", href: "/blog", icon: BookOpen },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState<string | null>(null);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [treatmentsHovered, setTreatmentsHovered] = useState(false);
  const [resourcesHovered, setResourcesHovered] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const leaveTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    setMobileTreatmentsOpen(false);
    setMobileCategoryOpen(null);
    setTreatmentsHovered(false);
    setHoveredCategory(null);
    setResourcesHovered(false);
    if (pathname === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const openTreatmentsMenu = () => {
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    setTreatmentsHovered(true);
  };

  const closeTreatmentsMenu = () => {
    leaveTimer.current = window.setTimeout(() => {
      setTreatmentsHovered(false);
      setHoveredCategory(null);
    }, 140);
  };

  const linkClass = (active: boolean) =>
    `text-sm font-semibold transition-colors ${
      active ? "text-[#0B3D8C]" : "text-[#0B3D8C]/80 hover:text-[#0B3D8C]"
    }`;


  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0"
          >
            <div className="relative h-12 w-12 sm:h-14 sm:w-14 overflow-hidden shrink-0">
              <Image
                src={siteConfig.logoPath}
                alt={`${siteConfig.doctorName} Logo`}
                fill
                className="object-contain object-left mix-blend-multiply"
                priority
                sizes="56px"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <p className="text-[11px] sm:text-sm md:text-base font-extrabold tracking-wide uppercase truncate text-[#0B3D8C]">
                {siteConfig.doctorName}
              </p>
              <p className="text-[7px] sm:text-[8px] md:text-[9px] font-semibold tracking-[0.04em] sm:tracking-[0.06em] text-[#1F9D4A] uppercase truncate mt-0.5">
                {siteConfig.specialty}
              </p>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-5 2xl:gap-6">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              className={`${linkClass(isActive("/"))} relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-[#0B3D8C] after:transition-all ${
                isActive("/") ? "after:w-full" : "after:w-0 hover:after:w-full"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about-us"
              onClick={(e) => handleNavClick(e, "/about-us")}
              className={linkClass(isActive("/about-us"))}
            >
              About Doctor
            </Link>

            <div
              className="relative py-6"
              onMouseEnter={openTreatmentsMenu}
              onMouseLeave={closeTreatmentsMenu}
            >
              <Link
                href="/services"
                onClick={(e) => handleNavClick(e, "/services")}
                className={`inline-flex items-center gap-1.5 ${linkClass(
                  isActive("/services") || treatmentsHovered
                )}`}
              >
                Treatments
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    treatmentsHovered ? "rotate-180" : ""
                  }`}
                />
              </Link>

              <div
                className={`absolute left-1/2 top-full -translate-x-1/2 w-[min(760px,calc(100vw-2rem))] pt-2 transition-all duration-300 ease-out origin-top ${
                  treatmentsHovered
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "opacity-0 -translate-y-2 scale-[0.98] pointer-events-none"
                }`}
              >
                <div className="rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-[#0B3D8C]/18">
                  <div className="flex items-center justify-between rounded-t-2xl border-b border-slate-100 bg-gradient-to-r from-[#F8FAFC] to-white px-5 py-3.5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#1F9D4A]">
                        Surgical Care
                      </p>
                      <p className="text-sm font-bold text-[#0B3D8C]">
                        Treatments
                      </p>
                    </div>
                    <Link
                      href="/services"
                      onClick={(e) => handleNavClick(e, "/services")}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0B3D8C] hover:text-[#1F9D4A] transition-colors"
                    >
                      View All Treatments
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-3 gap-3 p-4">
                    {treatmentCategories.map((category, index) => {
                      const isHovered = hoveredCategory === category.slug;
                      const flyoutAlignRight = index % 3 === 2;
                      return (
                        <div
                          key={category.slug}
                          className="relative"
                          onMouseEnter={() => setHoveredCategory(category.slug)}
                          onMouseLeave={() => setHoveredCategory(null)}
                        >
                          <Link
                            href={`/services/${category.slug}`}
                            onFocus={() => setHoveredCategory(category.slug)}
                            onClick={(e) =>
                              handleNavClick(e, `/services/${category.slug}`)
                            }
                            className={`group flex min-h-[78px] items-start gap-3 rounded-xl border px-3.5 py-3.5 transition-all duration-200 ${
                              isHovered
                                ? "border-[#1F9D4A] bg-[#E8F7EE] shadow-sm"
                                : "border-slate-200 bg-[#F8FAFC] hover:border-[#1F9D4A]/50 hover:bg-white"
                            }`}
                          >
                            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
                              <Image
                                src={category.imagePath}
                                alt={category.title}
                                fill
                                className="object-cover"
                                sizes="40px"
                              />
                            </div>
                            <div className="min-w-0">
                              <p
                                className={`text-sm font-bold leading-snug transition-colors ${
                                  isHovered ? "text-[#1F9D4A]" : "text-[#0B3D8C]"
                                }`}
                              >
                                {category.title}
                              </p>
                              <span
                                className={`mt-1 inline-flex items-center gap-1 text-[11px] font-semibold transition-colors ${
                                  isHovered
                                    ? "text-[#1F9D4A]"
                                    : "text-[#0B3D8C]/70 group-hover:text-[#1F9D4A]"
                                }`}
                              >
                                View all
                                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            </div>
                          </Link>

                          <div
                            className={`absolute top-full z-20 w-[min(320px,calc(100vw-3rem))] pt-2 transition-all duration-200 ${
                              flyoutAlignRight ? "right-0" : "left-0"
                            } ${
                              isHovered
                                ? "visible translate-y-0 opacity-100"
                                : "invisible pointer-events-none -translate-y-1 opacity-0"
                            }`}
                          >
                            <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-[#0B3D8C]/15">
                              <div className="mb-1 flex items-center justify-between px-2 py-1.5">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1F9D4A]">
                                  {category.title}
                                </p>
                                <Link
                                  href={`/services/${category.slug}`}
                                  onClick={(e) =>
                                    handleNavClick(e, `/services/${category.slug}`)
                                  }
                                  className="text-[11px] font-bold text-[#0B3D8C] hover:text-[#1F9D4A]"
                                >
                                  View all
                                </Link>
                              </div>
                              <div className="max-h-[280px] space-y-0.5 overflow-y-auto">
                                {category.items.map((item) => {
                                  const href = `/services/${item.slug}`;
                                  return (
                                    <Link
                                      key={`${category.slug}-${item.slug}`}
                                      href={href}
                                      onClick={(e) => handleNavClick(e, href)}
                                      className="group/item flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] font-medium text-slate-700 transition-colors hover:bg-[#E8F7EE] hover:text-[#1F9D4A]"
                                    >
                                      <span className="pr-2 leading-snug">{item.title}</span>
                                      <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover/item:opacity-100" />
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/blog"
              onClick={(e) => handleNavClick(e, "/blog")}
              className={linkClass(isActive("/blog"))}
            >
              Health Blogs
            </Link>

            <Link
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className={linkClass(isActive("/contact"))}
            >
              Contact Us
            </Link>
          </nav>

          <div className="hidden xl:flex items-center shrink-0">
            <Link
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className="inline-flex items-center gap-2 bg-[#0B3D8C] hover:bg-[#072A63] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-all"
            >
              <CalendarDays className="w-4 h-4" />
              Book Appointment
            </Link>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <Link
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className="inline-flex items-center gap-1.5 bg-[#0B3D8C] hover:bg-[#072A63] text-white text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full shadow-sm transition-colors"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              Book
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center p-2 rounded-lg text-[#0B3D8C] hover:bg-slate-100 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-1.5 shadow-lg max-h-[80vh] overflow-y-auto">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-[#0B3D8C] hover:bg-[#E8F7EE] hover:text-[#1F9D4A] transition-colors"
          >
            Home
          </Link>

          <Link
            href="/about-us"
            onClick={(e) => handleNavClick(e, "/about-us")}
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-[#0B3D8C] hover:bg-[#E8F7EE] hover:text-[#1F9D4A] transition-colors"
          >
            About Doctor
          </Link>

          <div>
            <button
              type="button"
              onClick={() => setMobileTreatmentsOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-[#0B3D8C] hover:bg-[#E8F7EE] hover:text-[#1F9D4A] transition-colors"
            >
              <span>Treatments</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileTreatmentsOpen ? "rotate-180 text-[#1F9D4A]" : ""
                }`}
              />
            </button>
            {mobileTreatmentsOpen && (
              <div className="pl-3 pr-1 py-1 space-y-1.5 border-l-2 border-[#1F9D4A]/30 ml-3 mt-1">
                <Link
                  href="/services"
                  onClick={(e) => handleNavClick(e, "/services")}
                  className="block px-3 py-2 rounded-md text-sm font-bold text-[#1F9D4A] hover:bg-[#E8F7EE]"
                >
                  All Treatments
                </Link>
                {treatmentCategories.map((category) => {
                  const isOpen = mobileCategoryOpen === category.slug;
                  return (
                    <div key={category.slug} className="rounded-lg bg-[#F8FAFC]">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileCategoryOpen((prev) =>
                            prev === category.slug ? null : category.slug
                          )
                        }
                        className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-semibold text-[#0B3D8C]"
                      >
                        <span>{category.title}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isOpen ? "rotate-180 text-[#1F9D4A]" : "text-slate-400"
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="space-y-0.5 px-2 pb-2">
                          <Link
                            href={`/services/${category.slug}`}
                            onClick={(e) =>
                              handleNavClick(e, `/services/${category.slug}`)
                            }
                            className="block rounded-md px-3 py-2 text-xs font-bold text-[#1F9D4A] hover:bg-[#E8F7EE]"
                          >
                            View {category.title}
                          </Link>
                          {category.items.map((item) => {
                            const href = `/services/${item.slug}`;
                            return (
                              <Link
                                key={`${category.slug}-${item.slug}`}
                                href={href}
                                onClick={(e) => handleNavClick(e, href)}
                                className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-[#E8F7EE] hover:text-[#1F9D4A]"
                              >
                                {item.title}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/blog"
            onClick={(e) => handleNavClick(e, "/blog")}
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-[#0B3D8C] hover:bg-[#E8F7EE] hover:text-[#1F9D4A] transition-colors"
          >
            Health Blogs
          </Link>

          <Link
            href="/contact"
            onClick={(e) => handleNavClick(e, "/contact")}
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-[#0B3D8C] hover:bg-[#E8F7EE] hover:text-[#1F9D4A] transition-colors"
          >
            Contact Us
          </Link>

          <div className="pt-3">
            <Link
              href="/contact"
              onClick={(e) => handleNavClick(e, "/contact")}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0B3D8C] hover:bg-[#072A63] text-white text-sm font-semibold px-5 py-3 rounded-full transition-colors"
            >
              <CalendarDays className="w-4 h-4" />
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
