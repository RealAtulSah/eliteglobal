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
    <section className="py-20 md:py-28 relative bg-[#F4F7FB] border-b border-slate-200/80 overflow-hidden">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-[#E8F2FC]/80 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-4">
            How Pricing Works
          </h2>
          <p className="text-lg sm:text-xl font-medium text-slate-600">
            A simple, transparent 4-step approach designed to eliminate uncertainty and deliver predictable value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div key={idx} className="relative group">
                <div className="relative bg-white rounded-3xl p-7 sm:p-8 h-full border border-slate-200 hover:border-[#0768C7]/50 hover:shadow-lg hover:shadow-[#0768C7]/10 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden shadow-xs">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0D2547] via-[#0768C7] to-[#0D2547]" />

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-[#0768C7]/20 bg-[#E8F2FC] text-[#0768C7] transition-all duration-300 group-hover:bg-[#0768C7] group-hover:text-white group-hover:scale-105">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-4xl sm:text-5xl font-black tracking-tight text-[#0768C7]/15 group-hover:text-[#0768C7]/25 transition-colors duration-300 select-none">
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

                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-[40%] -right-3.5 w-7 items-center justify-center -translate-y-1/2 z-20 pointer-events-none">
                    <div className="w-full h-[2px] bg-[#0768C7]/25" />
                    <div className="absolute w-2 h-2 rounded-full bg-[#0768C7] ring-4 ring-[#F4F7FB]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
