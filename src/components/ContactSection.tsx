"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/siteContent";

interface ContactSectionProps {
  autoScrollToForm?: boolean;
}

export default function ContactSection({ autoScrollToForm = false }: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoScrollToForm) return;
    const timer = setTimeout(() => {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 220);
    return () => clearTimeout(timer);
  }, [autoScrollToForm]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2241]">
              Ready to Grow Your Business?
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Tell us about your goals and our strategists at {siteConfig.brandName} will prepare a tailored growth plan for you.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#FFF3EB] text-[#F25C05] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Office Address
                  </p>
                  <p className="text-sm font-semibold text-[#0B2241] mt-0.5">
                    {siteConfig.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#FFF3EB] text-[#F25C05] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email Us
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-sm font-semibold text-[#0B2241] hover:text-[#F25C05] transition-colors mt-0.5 block"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#FFF3EB] text-[#F25C05] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Call Us
                  </p>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                    className="text-sm font-semibold text-[#0B2241] hover:text-[#F25C05] transition-colors mt-0.5 block"
                  >
                    {siteConfig.contact.phone}
                  </a>
                  <p className="text-xs text-slate-500 mt-1">
                    Course Inquiry: {siteConfig.contact.coursePhone}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            id="contact-form"
            ref={formRef}
            className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm scroll-mt-24"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#0B2241]">
                  Thank You! Inquiry Received
                </h3>
                <p className="text-slate-600 max-w-md mx-auto text-sm sm:text-base">
                  Our team at {siteConfig.brandName} will review your message and get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center justify-center bg-[#0B2241] hover:bg-[#153560] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0B2241] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B2241] focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0B2241] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B2241] focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0B2241] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B2241] focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0B2241] mb-1.5">
                      Service Interested In
                    </label>
                    <select className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B2241] focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20">
                      <option>SEO Optimization</option>
                      <option>Social Media Marketing</option>
                      <option>Web Design &amp; Development</option>
                      <option>PPC Management</option>
                      <option>Content Marketing</option>
                      <option>Online Reputation Management</option>
                      <option>Digital Marketing Course</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B2241] mb-1.5">
                    Project Details *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your website, goals, or timeline..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B2241] focus:border-[#F25C05] focus:outline-none focus:ring-2 focus:ring-[#F25C05]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F25C05] hover:bg-[#D94E00] text-white font-semibold px-6 py-3.5 rounded-lg shadow-md shadow-[#F25C05]/25 transition-colors cursor-pointer"
                >
                  Send Free Audit Request
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
