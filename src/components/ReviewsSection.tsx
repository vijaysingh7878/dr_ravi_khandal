"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";
import { reviewsContent, siteConfig } from "@/data/siteContent";

export default function ReviewsSection() {
  const items = reviewsContent.items;
  const [slidesPerView, setSlidesPerView] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 768) {
        setSlidesPerView(1);
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(3);
      }
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const maxIndex = Math.max(0, items.length - slidesPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || isDragging) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused, isDragging, nextSlide]);

  // Unified pointer/mouse/touch drag handlers for effortless manual sliding
  const startDrag = (clientX: number) => {
    dragStartX.current = clientX;
    setIsDragging(true);
    setDragOffset(0);
  };

  const moveDrag = (clientX: number) => {
    if (!isDragging || dragStartX.current === null) return;
    setDragOffset(clientX - dragStartX.current);
  };

  const endDrag = () => {
    if (!isDragging) return;
    if (dragOffset < -50) {
      nextSlide();
    } else if (dragOffset > 50) {
      prevSlide();
    }
    dragStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <section
      id="reviews"
      className="py-20 bg-gradient-to-b from-[#F8FAFC] to-white border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Rating Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
              <Star className="w-3.5 h-3.5 fill-[#F25C05] text-[#F25C05]" />
              Client Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2241]">
              Loved by Growing Businesses
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Swipe, drag, or use the arrows to read verified reviews from {siteConfig.brandName} clients.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
            <div className="bg-white border border-slate-200/90 rounded-2xl px-5 py-3.5 shadow-sm flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#0B2241] text-white font-extrabold text-lg flex items-center justify-center">
                {reviewsContent.rating}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#F25C05] text-[#F25C05]"
                    />
                  ))}
                </div>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">
                  {reviewsContent.totalReviews}+ Verified Google Reviews
                </p>
              </div>
            </div>

            {/* Prev / Next Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous review"
                className="w-11 h-11 rounded-full bg-white border border-slate-200 hover:border-[#F25C05] hover:bg-[#F25C05] text-[#0B2241] hover:text-white flex items-center justify-center shadow-sm transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next review"
                className="w-11 h-11 rounded-full bg-white border border-slate-200 hover:border-[#F25C05] hover:bg-[#F25C05] text-[#0B2241] hover:text-white flex items-center justify-center shadow-sm transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Drag / Swipe + Auto-Sliding Carousel */}
        <div
          className="overflow-hidden -mx-3 py-2 select-none cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            endDrag();
          }}
          onMouseDown={(e) => startDrag(e.clientX)}
          onMouseMove={(e) => moveDrag(e.clientX)}
          onMouseUp={endDrag}
          onTouchStart={(e) => startDrag(e.touches[0].clientX)}
          onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
          onTouchEnd={endDrag}
        >
          <div
            className={`flex will-change-transform ${
              isDragging
                ? "transition-none"
                : "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            }`}
            style={{
              transform: `translate3d(calc(-${(safeIndex * 100) / slidesPerView}% + ${dragOffset}px), 0, 0)`,
            }}
          >
            {items.map((review) => (
              <div
                key={review.name}
                style={{ width: `${100 / slidesPerView}%` }}
                className="shrink-0 px-3"
              >
                <div className="group relative h-full bg-white rounded-2xl p-7 border border-slate-200/90 hover:border-[#F25C05]/60 shadow-sm hover:shadow-xl hover:shadow-[#0B2241]/5 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                  {/* Subtle Top Accent Bar */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0B2241] via-[#F25C05] to-[#0B2241] opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#F25C05] text-[#F25C05]"
                          />
                        ))}
                      </div>
                      <div className="w-9 h-9 rounded-full bg-[#FFF3EB] text-[#F25C05] flex items-center justify-center">
                        <Quote className="w-4 h-4" />
                      </div>
                    </div>

                    <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0B2241] to-[#1D447B] text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                        {review.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#0B2241] truncate">
                          {review.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {review.role}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-1 text-[11px] font-semibold shrink-0">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      Google
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
            const active = safeIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to review slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? "w-8 bg-[#F25C05]"
                    : "w-2.5 bg-slate-300 hover:bg-[#0B2241]/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}