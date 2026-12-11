"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Play,
  Pause,
} from "lucide-react";
import { heroContent } from "@/data/siteContent";

const HERO_BG_VIDEO_URL =
  "https://videos.pexels.com/video-files/3129671/3129671-hd_1280_720_30fps.mp4";

const HERO_CARD_VIDEO_URL =
  "https://videos.pexels.com/video-files/3255275/3255275-hd_1280_720_25fps.mp4";

export default function HeroSection() {
  const cardVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    const video = cardVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#07172E] text-white"
    >
      {/* Full-Section Continuous Background Video */}
      <video
        src={HERO_BG_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Branded Navy Overlay for Crisp Readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B2241]/85 via-[#0B2241]/72 to-[#07172E]/88" />
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F25C05]/20 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 max-w-full bg-white/10 border border-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-[#FF8A3D]">
              <span className="w-2 h-2 rounded-full bg-[#F25C05] animate-pulse shrink-0" />
              <a
                href="https://share.google/ur0tc7s3f2lqKUVtp"
                target="_blank"
                rel="noopener noreferrer"
                className="truncate"
              >
                {heroContent.badge}
              </a>
              <ArrowRight className="w-3 h-3 shrink-0" />
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
            From Google Searches to Business Success {" "}
              <span className="text-[#F25C05]">Digital Marketing Services</span> That Make It Happen
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              {heroContent.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://share.google/ur0tc7s3f2lqKUVtp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#F25C05] hover:bg-[#D94E00] text-white font-semibold px-7 py-3.5 rounded-lg shadow-lg shadow-[#F25C05]/30 transition-all"
              >
                {heroContent.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold px-7 py-3.5 rounded-lg transition-all"
              >
                {heroContent.secondaryCta}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-sm text-slate-200">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F25C05]" />
                ROI-Driven Campaigns
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F25C05]" />
                Transparent Reporting
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F25C05]" />
                269+ 5-Star Reviews
              </span>
            </div>
          </div>

          {/* Right Side Featured Video Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl bg-white/10 p-2.5 border border-white/20 backdrop-blur-md shadow-2xl">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#07172E]">
                <video
                  ref={cardVideoRef}
                  src={HERO_CARD_VIDEO_URL}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />

                {/* Subtle Gradient Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07172E]/70 via-transparent to-[#07172E]/25" />

                {/* Top Left Badge */}
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-[#0B2241]/80 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-semibold text-white">
                  <span className="w-2 h-2 rounded-full bg-[#F25C05] animate-pulse" />
                  Rising India • Agency Reel
                </div>

                {/* Video Controls */}
                <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                    className="w-9 h-9 rounded-full bg-[#0B2241]/80 hover:bg-[#F25C05] backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-3.5 flex items-center justify-between gap-3">
                  <div className="rounded-xl bg-[#0B2241]/80 backdrop-blur-md border border-white/15 px-3 py-1.5 sm:px-4 sm:py-2 max-w-full">
                    <p className="text-[10px] sm:text-xs font-bold text-[#FF8A3D] uppercase tracking-wider truncate">
                      360° Digital Growth Team
                    </p>
                    <p className="text-[11px] sm:text-sm font-semibold text-white truncate">
                      Strategy • SEO • Web • Video • Paid Ads
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}