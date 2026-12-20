"use client";

import { siteConfig } from "@/data/siteContent";
import { uniqueMenuTreatments } from "@/data/treatmentCatalog";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Hospital,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

interface ContactSectionProps {
  autoScrollToForm?: boolean;
}

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  siteConfig.contact.address
)}`;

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1F9D4A] bg-[#E8F7EE] px-3.5 py-1.5 rounded-full">
            Appointments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C]">
            Book an Appointment with Dr. Ravi Khandal in Jaipur
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <div className="w-10 h-10 rounded-lg bg-[#E8F7EE] text-[#1F9D4A] flex items-center justify-center mb-4">
              <CalendarDays className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0B3D8C]">
              Get Expert Surgical Consultation
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Request a consultation for laser piles, fissure, fistula,
              pilonidal sinus, or laparoscopic surgical advice. Examination
              comes before any procedure is planned.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <div className="w-10 h-10 rounded-lg bg-[#E8F7EE] text-[#1F9D4A] flex items-center justify-center mb-4">
              <Hospital className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0B3D8C]">
              Visit Our Clinic / Hospital
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Consultations are held at Shri Ganpati Hospital, Hanuman Plaza,
              Jhotwara, Jaipur. Call before visiting so timing can be confirmed.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <div className="w-10 h-10 rounded-lg bg-[#E8F7EE] text-[#1F9D4A] flex items-center justify-center mb-4">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0B3D8C]">
              Contact &amp; Appointment Details
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Call or WhatsApp {siteConfig.contact.phone}, email{" "}
              {siteConfig.contact.email}, or submit the appointment form below.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D8C]">
              Dr. Ravi Khandal - Laser Piles & Laparoscopic Surgeon Jaipur
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#E8F7EE] text-[#1F9D4A] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0B3D8C]">
                    Clinic / Hospital Address
                  </h3>
                  <p className="text-sm font-semibold text-slate-600 mt-1">
                    {siteConfig.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#E8F7EE] text-[#1F9D4A] flex items-center justify-center shrink-0">
                  <ExternalLink className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0B3D8C]">
                    Google Maps Location
                  </h3>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#1F9D4A] hover:underline mt-1 inline-flex items-center gap-1"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteConfig.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-semibold text-[#0B3D8C] hover:text-[#1F9D4A] mt-1"
                  >
                    View Google Business Profile
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#E8F7EE] text-[#1F9D4A] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0B3D8C]">
                    Consultation Timings
                  </h3>
                  <p className="text-sm font-semibold text-slate-600 mt-1">
                    {siteConfig.contact.timingsNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-[#E8F7EE] text-[#1F9D4A] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0B3D8C]">
                    Contact Information
                  </h3>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                    className="text-sm font-semibold text-[#0B3D8C] hover:text-[#1F9D4A] transition-colors mt-1 block"
                  >
                    {siteConfig.contact.phone}
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-sm font-semibold text-[#0B3D8C] hover:text-[#1F9D4A] transition-colors mt-1 flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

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
                <h3 className="text-2xl font-extrabold text-[#0B3D8C]">
                  Request received
                </h3>
                <p className="text-slate-600 max-w-md mx-auto text-sm sm:text-base">
                  The clinic will contact you to confirm the appointment. For
                  urgent symptoms, call {siteConfig.contact.phone} or visit emergency care.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center justify-center bg-[#0B3D8C] hover:bg-[#1A5099] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0B3D8C] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Patient name"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B3D8C] focus:border-[#1F9D4A] focus:outline-none focus:ring-2 focus:ring-[#1F9D4A]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0B3D8C] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 85610 64031"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B3D8C] focus:border-[#1F9D4A] focus:outline-none focus:ring-2 focus:ring-[#1F9D4A]/20"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#0B3D8C] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@email.com"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B3D8C] focus:border-[#1F9D4A] focus:outline-none focus:ring-2 focus:ring-[#1F9D4A]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0B3D8C] mb-1.5">
                      Concern / Treatment
                    </label>
                    <select className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B3D8C] focus:border-[#1F9D4A] focus:outline-none focus:ring-2 focus:ring-[#1F9D4A]/20">
                      <option>General consultation</option>
                      {uniqueMenuTreatments.map((service) => (
                        <option key={service.slug}>{service.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#0B3D8C] mb-1.5">
                    Symptoms or message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe symptoms, duration, and any previous treatment..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B3D8C] focus:border-[#1F9D4A] focus:outline-none focus:ring-2 focus:ring-[#1F9D4A]/20"
                  />
                </div>

                <p className="text-xs text-slate-500">
                  By submitting, you consent to the clinic contacting you about
                  this appointment request. Do not send emergency symptoms through
                  this form.
                </p>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1F9D4A] hover:bg-[#178A3E] text-white font-semibold px-6 py-3.5 rounded-lg shadow-md shadow-[#1F9D4A]/25 transition-colors cursor-pointer"
                >
                  Request Appointment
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
