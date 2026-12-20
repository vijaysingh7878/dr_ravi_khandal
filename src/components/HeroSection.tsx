import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { heroContent, siteConfig } from "@/data/siteContent";

const highlightIcons = [ShieldCheck, Users, Star];

function HeroCopy({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`max-w-xl ${compact ? "space-y-4" : "space-y-5 lg:space-y-6"}`}>
      <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#0B3D8C]/10 shadow-sm px-3.5 py-1.5 text-xs font-semibold text-[#0B3D8C]">
        <MapPin className="w-3.5 h-3.5 text-[#1F9D4A]" />
        {heroContent.location}
      </div>

      <div className="space-y-3">
        <h1 className="text-4xl sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-tight leading-[1.08] text-[#0B3D8C]">
          {heroContent.name}
        </h1>
        <p className="text-xl sm:text-2xl lg:text-[1.6rem] font-bold leading-snug text-[#1F9D4A] max-w-xl">
          {heroContent.headline}
        </p>
      </div>

      <p className="text-base sm:text-lg text-slate-700 max-w-xl leading-relaxed">
        {heroContent.subheadline}
      </p>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-[#0B3D8C] hover:bg-[#072A63] text-white font-semibold px-6 py-3.5 rounded-full shadow-lg shadow-[#0B3D8C]/15 transition-colors"
        >
          <CalendarDays className="w-4 h-4" />
          {heroContent.primaryCta}
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 border border-[#0B3D8C]/30 bg-white/85 hover:bg-white text-[#0B3D8C] font-semibold px-6 py-3.5 rounded-full transition-colors"
        >
          {heroContent.secondaryCta}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm text-[#0B3D8C]">
        {heroContent.highlights.map((label, index) => {
          const Icon = highlightIcons[index] ?? ShieldCheck;
          return (
            <span key={label} className="inline-flex items-center gap-2">
              <Icon className="w-4 h-4 text-[#1F9D4A] shrink-0" />
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#D7F1FB] text-[#0B3D8C]">
      <div className="relative hidden lg:block lg:aspect-[1323/771]">
        <Image
          src={siteConfig.heroBgPath}
          alt="Dr. Ravi Khandal, laser and laparoscopic surgeon in Jaipur"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/35 via-white/10 to-transparent"
        />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-8">
          <HeroCopy />
        </div>
      </div>

      <div className="lg:hidden">
        <div className="relative w-full aspect-[1346/758] bg-[#D7F1FB]">
          <Image
            src={siteConfig.heroBgMobilePath}
            alt="Dr. Ravi Khandal, laser and laparoscopic surgeon in Jaipur"
            fill
            priority
            sizes="100vw"
            className="object-contain object-center"
          />
        </div>
        <div className="px-4 py-8 sm:px-6">
          <HeroCopy compact />
        </div>
      </div>
    </section>
  );
}
