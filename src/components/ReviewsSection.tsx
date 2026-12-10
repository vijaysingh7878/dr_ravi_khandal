import { Star, Quote } from "lucide-react";
import { reviewsContent, siteConfig } from "@/data/siteContent";

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 bg-[#F8FAFC] border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Rating Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
              Client Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2241]">
              Trusted by Growing Businesses
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl px-6 py-4 shadow-sm flex items-center gap-4">
            <div>
              <p className="text-sm font-bold text-[#0B2241]">{siteConfig.brandName}</p>
              <div className="flex items-center gap-1 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#F25C05] text-[#F25C05]"
                  />
                ))}
                <span className="ml-1.5 text-sm font-extrabold text-[#0B2241]">
                  {reviewsContent.rating}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Based on {reviewsContent.totalReviews} Google reviews
              </p>
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewsContent.items.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#F25C05] text-[#F25C05]"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-300" />
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0B2241] text-white font-bold text-sm flex items-center justify-center">
                  {review.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B2241]">{review.name}</p>
                  <p className="text-xs text-slate-500">{review.role} • Posted on Google</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
