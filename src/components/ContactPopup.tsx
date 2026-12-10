"use client";

import { useEffect, useState, useCallback, FormEvent } from "react";
import { X, Send, CheckCircle2, Sparkles, PhoneCall } from "lucide-react";
import { siteConfig } from "@/data/siteContent";

const EXIT_DURATION_MS = 720;

type PopupPhase = "hidden" | "entering" | "open" | "exiting";

export default function ContactPopup() {
  const [phase, setPhase] = useState<PopupPhase>("hidden");
  const [submitted, setSubmitted] = useState(false);

  const handleClose = useCallback(() => {
    if (phase === "exiting" || phase === "hidden") return;
    setPhase("exiting");
    setTimeout(() => {
      setPhase("hidden");
    }, EXIT_DURATION_MS);
  }, [phase]);

  useEffect(() => {
    const openTimer = setTimeout(() => {
      // Mount off-screen on the LEFT first
      setPhase("entering");
      // Next paint frames: glide smoothly into center
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPhase("open");
        });
      });
    }, 650);

    return () => clearTimeout(openTimer);
  }, []);

  useEffect(() => {
    if (phase === "hidden") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, handleClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (phase === "hidden") return null;

  const isBackdropVisible = phase === "open";

  // Pure GPU inline transform transitions — zero class/keyframe handoff glitch
  const cardStyle: React.CSSProperties =
    phase === "entering"
      ? {
          transformOrigin: "bottom left",
          transform: "translate3d(-110vw, 0, 0) rotate(0deg)",
          opacity: 0,
          transition: "none",
        }
      : phase === "open"
      ? {
          transformOrigin: "bottom left",
          transform: "translate3d(0, 0, 0) rotate(0deg)",
          opacity: 1,
          transition:
            "transform 550ms cubic-bezier(0.16, 1, 0.3, 1), opacity 450ms ease-out",
        }
      : {
          transformOrigin: "bottom left",
          transform: "translate3d(0, 110vh, 0) rotate(42deg)",
          opacity: 0,
          transition:
            "transform 700ms cubic-bezier(0.55, 0.06, 0.68, 0.19), opacity 600ms ease-in",
        };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-popup-title"
    >
      {/* Smooth Animated Backdrop */}
      <div
        onClick={handleClose}
        className={`absolute inset-0 bg-[#07172E]/70 transition-all duration-700 ease-out ${
          isBackdropVisible
            ? "opacity-100 backdrop-blur-sm"
            : "opacity-0 backdrop-blur-none"
        }`}
      />

      {/* Modal Card: enters from left, hinges & falls smoothly from bottom-left corner on close */}
      <div
        style={cardStyle}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200/80 will-change-transform"
      >
        {/* Top Branded Header */}
        <div className="relative bg-gradient-to-r from-[#0B2241] via-[#123059] to-[#0B2241] px-6 py-6 text-white">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close contact popup"
            className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white/10 hover:bg-[#F25C05] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F25C05]/20 border border-[#F25C05]/40 px-3 py-1 text-xs font-semibold text-[#FF9B57] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Free 30-Minute Strategy Call
          </div>
          <h2
            id="contact-popup-title"
            className="text-xl sm:text-2xl font-extrabold leading-snug pr-8"
          >
            Ready to Scale Your Brand to the Next Level?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
            Get a custom SEO, Web &amp; Ads roadmap from {siteConfig.brandName} experts.
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B2241]">
                Request Received!
              </h3>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Thank you for reaching out to {siteConfig.brandName}. Our strategist will contact you shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex items-center justify-center bg-[#0B2241] hover:bg-[#153560] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#0B2241] focus:bg-white focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#0B2241] focus:bg-white focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#0B2241] focus:bg-white focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us what service you need (SEO, Web Development, Video Editing, Ads...)"
                  className="w-full rounded-lg border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#0B2241] focus:bg-white focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20 transition-all"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-[#0B2241] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F25C05] hover:bg-[#D94E00] text-white text-sm font-semibold px-6 py-2.5 rounded-lg shadow-md shadow-[#F25C05]/25 transition-all cursor-pointer"
                >
                  Send Request
                  <Send className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-slate-500">
                <PhoneCall className="w-3.5 h-3.5 text-[#F25C05]" />
                <span>
                  Or call us directly at{" "}
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                    className="font-bold text-[#0B2241] hover:text-[#F25C05]"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
