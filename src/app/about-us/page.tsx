"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Target,
  Eye,
  MapPin,
  GraduationCap,
  Briefcase,
  Stethoscope,
  ShieldCheck,
  Phone,
  Clock,
  Award,
  UserCheck,
} from "lucide-react";

const doctorInfo = {
  eyebrow: "About Doctor",
  headline: "Dr. Ravi Khandal",
  roleTitle: "Consultant Surgeon | Minimal Access, Laser & Laparoscopic Surgeon",
  credentials: "MBBS, MS (Surgery), MMAS, FALS, EFIAGE, FISCP",
  heroSummary:
    "Evidence-based, ethical, and patient-centred surgical care across minimal access laparoscopic surgery, laser proctology, gastrointestinal surgery, and abdominal wall repair in Jaipur.",
  heroImage: "/images/hero-about.png",
  heroImageAlt:
    "Dr. Ravi Khandal - Minimal Access, Laser and Laparoscopic Surgeon in Jaipur",
  doctorName: "Dr. Ravi Khandal",
  specialty: "Consultant Surgeon | Minimal Access, Laser & Laparoscopic Surgeon",
  location: "Hanuman Plaza, Shri Ganpati Hospital, 9, Dukaan Kalwar Rd, Chandra Nagar, Govindpura, Jhotwara, Jaipur, Rajasthan 303012",
  phoneDisplay: "+91 85610 64031",
  timingsNote:
    "Please call to confirm consultation timings before visiting.",
  mapUrl: "https://share.google/PM3LDfMY2Z1sBTJiz",
  quickHighlights: [
    "MS (Gen. Surgery) & MMAS — SMS Medical College, Jaipur",
    "Fellowships: FALS, EFIAGE & FISCP",
    "Former SMS Hospital & SDMH Experience",
  ],
  profileBadge: "Professional Profile",
  profileTitle: "Consultation, diagnosis, and a clear treatment plan",
  profileParagraphs: [
    "Dr. Ravi Khandal is a Minimal Access Surgeon with professional experience in the field of surgery, advanced laparoscopic procedures, laser surgery and gastrointestinal surgical care.",
    "He has served at reputed medical institutions in Jaipur, including SMS Hospital and Santokba Durlabhji Memorial Hospital, gaining valuable experience in the evaluation and surgical management of a broad range of conditions.",
    "His clinical practice encompasses minimally invasive and conventional surgical procedures, with special clinical interests in laparoscopic surgery, gastrointestinal surgery, laser proctology and the management of common and complex surgical conditions.",
    "Dr. Khandal believes in combining sound surgical judgment, evidence-based medical practices and modern surgical techniques to provide appropriate, safe and patient-centred care.",
    "His approach emphasizes accurate diagnosis, individualized treatment planning, clear communication and comprehensive postoperative guidance.",
  ],
  qualifications: [
    {
      code: "MBBS",
      institution: "Dr. S. N. Medical College, Jodhpur",
    },
    {
      code: "MS (Gen.Surgery)",
      institution: "SMS Medical College, Jaipur",
    },
    {
      code: "MMAS",
      institution: "Master of Minimal Access Surgery (SMS,Jaipur)",
    },
    {
      code: "FALS",
      institution: "Fellowship in Advanced Laparoscopic Surgery",
    },
    {
      code: "EFIAGE",
      institution: "Fellowship credential in Endoscopy and Gastroenterology (Mumbai)",
    },
    {
      code: "FISCP",
      institution: "Fellowship credential in Surgical Coloproctology",
    },
  ],
  experienceIntro:
    "Dr. Ravi Khandal has gained professional experience through clinical and surgical responsibilities at established healthcare institutions.",
  experiences: [
    {
      institution: "SMS Hospital, Jaipur",
      role: "Former Faculty and Senior Residency experience in General Surgery.",
    },
    {
      institution: "Santokba Durlabhji Memorial Hospital, Jaipur",
      role: "Former A.Consultant.",
    },
    {
      institution: "ESIC Hospital, Udaipur",
      role: "Former Consultant, Minimal Access Surgery.",
    },
    {
      institution: "Private Hospital Practice",
      role: "Experience in providing general surgical, laparoscopic and laser surgical services.",
    },
  ],
  experienceOutro:
    "His professional journey has provided exposure to a diverse range of surgical conditions and multidisciplinary clinical environments.",
  expertiseAreas: [
    {
      number: "1",
      title: "Advanced Laparoscopic & Minimal Access Surgery",
      subtitle:
        "Special interest in minimally invasive surgical approaches, including:",
      items: [
        "Laparoscopic gallbladder stone surgery (Laparoscopic Cholecystectomy).",
        "Laparoscopic hernia surgery, including TAPP procedures.",
        "Laparoscopic appendicectomy.",
        "Selected gastrointestinal and abdominal surgeries.",
        "Management of abdominal wall hernias and related conditions.",
      ],
    },
    {
      number: "2",
      title: "Laser Proctology & Colorectal Surgery",
      subtitle:
        "Clinical interests in modern surgical management of anorectal and perianal conditions:",
      items: [
        "Laser treatment of piles (Haemorrhoids).",
        "Anal fissure treatment and sphincter-preserving approaches where appropriate.",
        "Fistula-in-ano surgery.",
        "Pilonidal sinus treatment.",
        "Management of complex and recurrent anorectal conditions.",
        "Selected reconstructive procedures for anorectal disorders.",
      ],
    },
    {
      number: "3",
      title: "Gastrointestinal Surgery",
      subtitle:
        "Evaluation and surgical management of various gastrointestinal conditions, including:",
      items: [
        "Acute abdominal conditions.",
        "Appendicitis.",
        "Gallbladder diseases.",
        "Gastrointestinal perforations.",
        "Selected intestinal and abdominal surgical conditions.",
      ],
    },
    {
      number: "4",
      title: "General & Abdominal Wall Surgery",
      subtitle:
        "Comprehensive evaluation and surgical care for abdominal wall and general conditions:",
      items: [
        "Inguinal, umbilical and incisional hernia surgery.",
        "Ventral hernia repair.",
        "Abdominal wall reconstruction procedures.",
        "Soft tissue and other general surgical conditions.",
        "Emergency general surgical conditions.",
      ],
    },
  ],
  principlesIntro:
    "Every patient deserves an accurate diagnosis, an honest explanation and an appropriate treatment plan.",
  principlesStatement:
    "Dr. Khandal believes that modern surgery is not simply about performing an operation; it is about selecting the right procedure for the right patient.",
  principles: [
    {
      step: "01",
      title: "Accurate Diagnosis",
      description:
        "Careful clinical assessment and appropriate investigations.",
    },
    {
      step: "02",
      title: "Individualized Treatment",
      description:
        "Selecting treatment according to the patient’s condition and clinical requirements.",
    },
    {
      step: "03",
      title: "Modern Surgical Techniques",
      description:
        "Considering laparoscopic, laser and minimally invasive approaches whenever clinically suitable.",
    },
    {
      step: "04",
      title: "Patient Communication",
      description:
        "Explaining the diagnosis, available treatment options, benefits and potential risks.",
    },
    {
      step: "05",
      title: "Comprehensive Care",
      description:
        "Emphasizing postoperative recovery, follow-up and long-term well-being.",
    },
  ],
  commitment: {
    title: "Professional Commitment",
    p1: "With a foundation in Minimal Access, Laparoscopic and Laser Surgery, Dr. Ravi Khandal remains committed to delivering ethical, evidence-based and patient-centred surgical care.",
    p2: "His objective is to make modern surgical treatment accessible while maintaining the highest possible standards of clinical judgment, patient safety and professional integrity.",
    signatureName: "Dr. Ravi Khandal",
    signatureRole: "Minimal Access Surgeon | Laser & Laparoscopic Surgery",
    signatureLocation: "Jaipur, Rajasthan, India",
  },
  cta: {
    eyebrow: "Surgical Consultation",
    title: "Book a Consultation with Dr. Ravi Khandal",
    subtitle:
      "Discuss symptoms, diagnostic reports, and minimally invasive surgical options in Jaipur.",
  },
};

export default function AboutUsPage() {
  const [imgError, setImgError] = useState(false);
  const sanitizedPhone = doctorInfo.phoneDisplay.replace(/[^+\d]/g, "");

  return (
    <div className="bg-white text-slate-800">
      {/* Top Hero Section: Mobile = Image on Top, Desktop = Image on Right */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3D8C] via-[#093273] to-[#062250] text-white py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Hero Left Content */}
            <div className="order-last lg:order-first lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#5FCF84] bg-white/10 border border-white/15 px-4 py-1.5 rounded-full">
                <Award className="w-3.5 h-3.5" />
                <span>{doctorInfo.eyebrow}</span>
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                  {doctorInfo.headline}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-[#5FCF84]">
                  {doctorInfo.roleTitle}
                </p>
                <p className="text-sm sm:text-base font-medium text-blue-100">
                  {doctorInfo.credentials}
                </p>
              </div>

              <p className="text-slate-200 text-base leading-relaxed max-w-2xl">
                {doctorInfo.heroSummary}
              </p>

              <div className="grid sm:grid-cols-3 gap-3 pt-1">
                {doctorInfo.quickHighlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-3 text-xs sm:text-sm text-slate-100 flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#5FCF84] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/appointments"
                  className="inline-flex items-center gap-2 bg-[#1F9D4A] hover:bg-[#178A3E] text-white font-semibold px-6 py-3.5 rounded-lg shadow-lg transition-colors"
                >
                  Book Appointment
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={`tel:${sanitizedPhone}`}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-5 py-3.5 rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#5FCF84]" />
                  <span>{doctorInfo.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Hero Doctor Image (Top on Mobile, Right on Desktop) */}
            <div className="order-first lg:order-last lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="rounded-3xl bg-white/10 p-2.5 border border-white/20 shadow-2xl">
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-[#07295E]">
                    {!imgError ? (
                      <img
                        src={doctorInfo.heroImage}
                        alt={doctorInfo.heroImageAlt}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                        <div className="w-20 h-20 rounded-full bg-[#1F9D4A]/20 border border-[#5FCF84]/40 flex items-center justify-center mb-4">
                          <UserCheck className="w-10 h-10 text-[#5FCF84]" />
                        </div>
                        <p className="text-xl font-extrabold text-white">
                          {doctorInfo.doctorName}
                        </p>
                        <p className="text-xs font-semibold text-[#5FCF84] mt-1">
                          {doctorInfo.credentials}
                        </p>
                        <p className="text-xs text-slate-300 mt-2">
                          Place doctor photo at{" "}
                          <code className="text-white bg-white/10 px-1.5 py-0.5 rounded">
                            public/images/dr-ravi-khandal.jpg
                          </code>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Profile & Contact Card */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1F9D4A] bg-[#E8F7EE] px-3.5 py-1.5 rounded-full">
                {doctorInfo.profileBadge}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C]">
                {doctorInfo.profileTitle}
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                {doctorInfo.profileParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl p-6 bg-[#0B3D8C] text-white shadow-lg">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5FCF84]">
                  Contact &amp; Specialty
                </p>
                <p className="text-xl font-extrabold mt-2">
                  {doctorInfo.doctorName}
                </p>
                <p className="text-xs font-semibold text-[#5FCF84] mt-1">
                  {doctorInfo.credentials}
                </p>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  <a
                    href={doctorInfo.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-300 hover:underline"
                  >
                    {doctorInfo.specialty}
                  </a>
                </p>
                <div className="mt-4 pt-4 border-t border-white/15 flex items-start gap-2.5 text-sm text-slate-200">
                  <MapPin className="w-4 h-4 text-[#5FCF84] shrink-0 mt-0.5" />
                  <span>{doctorInfo.location}</span>
                </div>
              </div>

              <div className="rounded-2xl p-6 bg-[#F8FAFC] border border-slate-200 space-y-3">
                <p className="text-sm font-bold text-[#0B3D8C]">
                  Appointment &amp; Consultation Info
                </p>
                <a
                  href={`tel:${sanitizedPhone}`}
                  className="text-xl font-extrabold text-[#1F9D4A] block hover:underline"
                >
                  {doctorInfo.phoneDisplay}
                </a>
                <div className="flex items-start gap-2.5 text-sm text-slate-600 pt-1">
                  <span>{doctorInfo.timingsNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Professional Qualifications + Professional Experience */}
      <section className="py-16 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Education & Professional Qualifications */}
            <div className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#E8F7EE] text-[#1F9D4A] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#0B3D8C]">
                  Education &amp; Professional Qualifications
                </h2>
              </div>

              <div className="divide-y divide-slate-100">
                {doctorInfo.qualifications.map((qual) => (
                  <div
                    key={qual.code}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                  >
                    <span className="font-extrabold text-[#0B3D8C] shrink-0">
                      {qual.code}
                    </span>
                    <span className="hidden sm:inline text-slate-400">–</span>
                    <span className="text-sm sm:text-base text-slate-600">
                      {qual.institution}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Experience */}
            <div className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#0B3D8C]/10 text-[#0B3D8C] flex items-center justify-center shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#0B3D8C]">
                  Professional Experience
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {doctorInfo.experienceIntro}
              </p>

              <ul className="space-y-3">
                {doctorInfo.experiences.map((exp) => (
                  <li
                    key={exp.institution}
                    className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-4"
                  >
                    <p className="font-bold text-[#0B3D8C]">{exp.institution}</p>
                    <p className="text-sm text-slate-600 mt-1">{exp.role}</p>
                  </li>
                ))}
              </ul>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {doctorInfo.experienceOutro}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Clinical Expertise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1F9D4A] bg-[#E8F7EE] px-3.5 py-1.5 rounded-full">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Clinical Specialties</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C]">
              Areas of Clinical Expertise
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {doctorInfo.expertiseAreas.map((area) => (
              <div
                key={area.number}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-8 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#0B3D8C] text-white text-sm font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {area.number}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#0B3D8C]">
                      {area.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {area.subtitle}
                  </p>
                </div>

                <ul className="space-y-2.5">
                  {area.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1F9D4A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principle of Patient Care (5 Principles) */}
      <section className="py-16 bg-[#F8FAFC] border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C]">
              Principle of Patient Care
            </h2>
            <p className="text-base font-semibold text-slate-700">
              {doctorInfo.principlesIntro}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {doctorInfo.principlesStatement}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {doctorInfo.principles.map((principle) => (
              <div
                key={principle.step}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3"
              >
                <div className="w-9 h-9 rounded-full bg-[#E8F7EE] text-[#1F9D4A] font-extrabold text-xs flex items-center justify-center">
                  {principle.step}
                </div>
                <h3 className="font-extrabold text-[#0B3D8C] text-base">
                  {principle.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Commitment */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#0B3D8C] text-white rounded-2xl p-8 sm:p-10 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1F9D4A] flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {doctorInfo.commitment.title}
              </h2>
              <p className="text-slate-300 leading-relaxed">
                {doctorInfo.commitment.p1}
              </p>
              <p className="text-slate-300 leading-relaxed">
                {doctorInfo.commitment.p2}
              </p>
            </div>

            <div className="bg-[#E8F7EE] border border-[#1F9D4A]/25 rounded-2xl p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#0B3D8C] flex items-center justify-center">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D8C]">
                  Patient-Centred Surgical Care
                </h2>
                <p className="text-slate-700 leading-relaxed">
                  {doctorInfo.principlesStatement}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1F9D4A]/20 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#1F9D4A] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-extrabold text-[#0B3D8C]">
                    {doctorInfo.commitment.signatureName}
                  </p>
                  <p className="text-slate-700">
                    {doctorInfo.commitment.signatureRole}
                  </p>
                  <p className="text-slate-600">
                    {doctorInfo.commitment.signatureLocation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#1F9D4A] to-[#178A3E] text-white p-8 sm:p-12 shadow-xl shadow-[#1F9D4A]/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-white/80">
                {doctorInfo.cta.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold">
                {doctorInfo.cta.title}
              </h2>
              <p className="text-white/90 text-base">
                {doctorInfo.cta.subtitle}
              </p>
            </div>
            <Link
              href="/appointments"
              className="inline-flex items-center gap-2 bg-[#0B3D8C] hover:bg-[#072A63] text-white font-semibold px-7 py-3.5 rounded-lg shadow-lg transition-colors shrink-0"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}