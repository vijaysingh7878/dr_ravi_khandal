import { ClipboardCheck, MessagesSquare, HeartPulse } from "lucide-react";
import { carePathway } from "@/data/siteContent";

const icons = [ClipboardCheck, MessagesSquare, HeartPulse];

export default function ClientsAndExpertsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1F9D4A] bg-[#E8F7EE] px-3.5 py-1.5 rounded-full">
              Care Pathway
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3D8C]">
              From first visit to follow-up
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {carePathway.map((item, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={item.name}
                  className="rounded-2xl p-7 bg-[#0B3D8C] text-white border border-[#1A5099] shadow-lg"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1F9D4A] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5FCF84] mt-1 mb-3">
                    {item.role}
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {item.description}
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
