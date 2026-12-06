import { Building2, Search, Settings2, CheckCircle2 } from "lucide-react";

export function HowPricingWorks() {
  const steps = [
    {
      number: "01",
      tag: "Discovery",
      title: "Tell Us About Your Business",
      description: "Share information about your company, users, devices, locations, and current IT environment.",
      icon: Building2,
    },
    {
      number: "02",
      tag: "Assessment",
      title: "Understand Your Requirements",
      description: "We'll discuss your current challenges, workflows, support expectations, and critical systems.",
      icon: Search,
    },
    {
      number: "03",
      tag: "Customization",
      title: "Choose Your Support Level",
      description: "Select a suitable service tier, SLA response speed, or configure a fully personalized support model.",
      icon: Settings2,
    },
    {
      number: "04",
      tag: "Activation",
      title: "Get Your IT Support Plan",
      description: "We'll outline complete services, scope, assigned engineers, and transparent all-inclusive pricing.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-12 md:py-20 lg:py-28 bg-[#F4F7FB] border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="text-left sm:text-center max-w-3xl sm:mx-auto mb-10 md:mb-16 lg:mb-20">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-3 sm:mb-4">
            How Pricing Works
          </h2>
          <p className="text-base sm:text-xl font-medium text-slate-600">
            A simple, transparent 4-step approach designed to eliminate uncertainty and deliver predictable value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div key={idx} className="group">
                <div className="bg-white rounded-3xl p-6 sm:p-8 h-full border border-slate-200 hover:border-[#0768C7]/40 transition-colors duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-[#0768C7]/20 bg-[#E8F2FC] text-[#0768C7] transition-colors duration-200 group-hover:bg-[#0768C7] group-hover:text-white">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-4xl sm:text-5xl font-black tracking-tight text-[#0768C7]/15 group-hover:text-[#0768C7]/25 transition-colors duration-200 select-none">
                        {step.number}
                      </span>
                    </div>

                    <div className="mb-3">
                      <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider border border-[#0768C7]/20 bg-[#E8F2FC] text-[#0768C7]">
                        {step.tag}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] group-hover:text-[#0768C7] transition-colors mb-3 leading-snug">
                      {step.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                    <span>Phase 0{idx + 1}</span>
                    <span className="font-semibold text-[#0D2547]">0{idx + 1}/04</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
