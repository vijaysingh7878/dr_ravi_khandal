import { siteConfig } from "@/data/siteContent";
import { ExternalLink, Star } from "lucide-react";

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 bg-gradient-to-b from-[#F8FAFC] to-white border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1F9D4A] bg-[#E8F7EE] px-3.5 py-1.5 rounded-full">
              <Star className="w-3.5 h-3.5 fill-[#1F9D4A] text-[#1F9D4A]" />
              Patient Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C]">
              Read publicly posted reviews on Google
            </h2>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
              Patient comments are published on the Google Business Profile.
              Open the profile to check location details and reviews before you
              book.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <a
              href={siteConfig.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#1F9D4A] hover:bg-[#178A3E] text-white font-semibold px-6 py-3.5 rounded-xl transition-colors"
            >
              View Google Profile
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://www.google.com/maps/place/Dr.+Ravi+Khandal+-+Laser+Piles+%26+Laparoscopic+Surgeon+Jaipur/@26.9494611,75.70891,17z/data=!4m18!1m9!3m8!1s0x396c1387b4e5a1c1:0x6523dea470c9e6c2!2sDr.+Ravi+Khandal+-+Laser+Piles+%26+Laparoscopic+Surgeon+Jaipur!8m2!3d26.9494611!4d75.7114849!9m1!1b1!16s%2Fg%2F11w3lsfp68!3m7!1s0x396c1387b4e5a1c1:0x6523dea470c9e6c2!8m2!3d26.9494611!4d75.7114849!9m1!1b1!16s%2Fg%2F11w3lsfp68?hl=en-GB&authuser=0&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-slate-300 text-[#0B3D8C] font-semibold px-6 py-3.5 rounded-xl hover:border-[#1F9D4A] transition-colors"
            >
              Patient reviews page
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
