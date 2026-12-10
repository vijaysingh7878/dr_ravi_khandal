import { Cpu, Sparkles, Users } from "lucide-react";
import { expertsList } from "@/data/siteContent";

const expertIcons = [Sparkles, Cpu, Users];

export default function ClientsAndExpertsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Technology Experts */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F25C05] bg-[#FFF3EB] px-3.5 py-1.5 rounded-full">
              Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2241]">
              Our Technology Experts Are Change Catalysts
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {expertsList.map((expert, idx) => {
              const Icon = expertIcons[idx % expertIcons.length];
              return (
                <div
                  key={expert.name}
                  className="rounded-2xl p-7 bg-[#0B2241] text-white border border-[#153560] shadow-lg"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F25C05] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">{expert.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF8A3D] mt-1 mb-3">
                    {expert.role}
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {expert.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
