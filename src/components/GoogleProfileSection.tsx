import { MapPin, Star, ExternalLink, Phone, Clock, BadgeCheck } from "lucide-react";
import { reviewsContent, siteConfig } from "@/data/siteContent";

const GOOGLE_PROFILE_URL = "https://share.google/ur0tc7s3f2lqKUVtp";

export default function GoogleProfileSection() {
  return (
    <section
      id="google-profile"
      className="py-20 bg-gradient-to-b from-white via-[#F8FAFC] to-white border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B2241] text-white p-7 sm:p-10 lg:p-14 shadow-2xl shadow-[#0B2241]/15">
          {/* Subtle Decorative Glows */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#F25C05]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-blue-500/15 blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy + Single CTA Button */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF8A3D] bg-white/10 border border-white/15 px-4 py-1.5 rounded-full">
                <BadgeCheck className="w-4 h-4 text-[#F25C05]" />
                Our Google Profile
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                Find Rising India&apos;s Digital Marketing Services on Google –
                Check Our Location, Services &amp; Customer Reviews
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Want to know more about Rising India? Visit our Google Business
                Profile to explore our digital marketing services in Jaipur,
                check our location, business details, and customer reviews. As a
                trusted{" "}
                <strong className="text-[#F25C05] font-bold">
                  digital marketing agency in Jaipur
                </strong>
                , we help local businesses grow with SEO services, Local SEO,
                social media marketing, Google Ads, and website development. You
                can also read customer reviews to learn about their experience
                with our digital marketing company in Jaipur. Check our Google
                profile and connect with Rising India to find the right online
                marketing solutions for your business.
              </p>

              <div className="pt-2">
                <a
                  href={GOOGLE_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#F25C05] hover:bg-[#D94E00] text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-[#F25C05]/30 transition-all"
                >
                  Visit Our Google Business Profile
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Verified Google Business Info Card */}
            <div className="lg:col-span-5 min-w-0">
              <div className="bg-white text-[#0B2241] rounded-2xl p-5 sm:p-8 shadow-2xl border border-white/20 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#FFF3EB] border border-[#F25C05]/20 flex items-center justify-center shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-6 h-6"
                        aria-hidden="true"
                      >
                        <path
                          fill="#4285F4"
                          d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.28 14.29a7.21 7.21 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.99-3.09z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.29 6.62l3.99 3.09c.95-2.85 3.6-4.96 6.72-4.96z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-[#0B2241]">
                        {siteConfig.brandName}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        Digital Marketing Agency • Jaipur
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-1 text-[11px] font-bold shrink-0">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Verified
                  </span>
                </div>

                {/* Rating Row */}
                <div className="flex items-center justify-between bg-[#F8FAFC] rounded-xl px-4 py-3 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-extrabold text-[#0B2241]">
                      {reviewsContent.rating}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#F25C05] text-[#F25C05]"
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-600">
                    {reviewsContent.totalReviews}+ Reviews
                  </span>
                </div>

                {/* Business Details */}
                <div className="space-y-3 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#F25C05] shrink-0 mt-0.5" />
                    <span className="leading-snug">{siteConfig.contact.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#F25C05] shrink-0" />
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                      className="font-semibold text-[#0B2241] hover:text-[#F25C05] transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#F25C05] shrink-0" />
                    <span>Mon – Sat: 10:00 AM – 7:00 PM</span>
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