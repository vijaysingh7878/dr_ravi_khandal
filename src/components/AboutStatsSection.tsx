import { aboutContent } from "@/data/siteContent";

export default function AboutStatsSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* About Text */}
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
              {aboutContent.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2241] leading-tight">
              {aboutContent.title}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {aboutContent.description}
            </p>
          </div>

          {/* Stats Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {aboutContent.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`rounded-2xl p-6 border transition-all ${
                  index === 0
                    ? "bg-[#0B2241] text-white border-[#0B2241] shadow-lg shadow-[#0B2241]/15"
                    : "bg-[#F8FAFC] text-[#0B2241] border-slate-200 hover:border-[#F25C05]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p
                      className={`text-3xl sm:text-4xl font-extrabold ${
                        index === 0 ? "text-[#F25C05]" : "text-[#F25C05]"
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p
                      className={`text-sm font-semibold mt-1 ${
                        index === 0 ? "text-slate-200" : "text-slate-600"
                      }`}
                    >
                      {stat.label}
                    </p>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-lg ${
                      index === 0
                        ? "bg-white/10 text-white"
                        : "bg-[#FFF3EB] text-[#F25C05]"
                    }`}
                  >
                    0{index + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
