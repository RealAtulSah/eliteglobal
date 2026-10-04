import { Building2, Search, Settings2, CheckCircle2 } from "lucide-react";

export function HowPricingWorks() {
  const steps = [
    {
      number: "01",
      tag: "Discovery",
      title: "Tell Us About Your Business",
      description: "Share information about your company, users, devices, locations, and current IT environment.",
      icon: Building2,
      badgeClass: "bg-sky-50 text-sky-600 border-sky-200/70 group-hover:bg-gradient-to-br group-hover:from-sky-500 group-hover:to-blue-600 group-hover:text-white group-hover:border-transparent",
      tagClass: "bg-sky-50 text-sky-700 border-sky-200/60",
      topLine: "bg-gradient-to-r from-sky-400 via-blue-500 to-sky-400",
      glowClass: "bg-sky-400/10",
      borderHover: "hover:border-sky-300 hover:shadow-[0_20px_45px_-12px_rgba(14,165,233,0.18)]",
      numberColor: "text-sky-500/15 group-hover:text-sky-500/25",
    },
    {
      number: "02",
      tag: "Assessment",
      title: "Understand Your Requirements",
      description: "We'll discuss your current challenges, workflows, support expectations, and critical systems.",
      icon: Search,
      badgeClass: "bg-indigo-50 text-indigo-600 border-indigo-200/70 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-violet-600 group-hover:text-white group-hover:border-transparent",
      tagClass: "bg-indigo-50 text-indigo-700 border-indigo-200/60",
      topLine: "bg-gradient-to-r from-indigo-400 via-violet-500 to-indigo-400",
      glowClass: "bg-indigo-400/10",
      borderHover: "hover:border-indigo-300 hover:shadow-[0_20px_45px_-12px_rgba(99,102,241,0.18)]",
      numberColor: "text-indigo-500/15 group-hover:text-indigo-500/25",
    },
    {
      number: "03",
      tag: "Customization",
      title: "Choose Your Support Level",
      description: "Select a suitable service tier, SLA response speed, or configure a fully personalized support model.",
      icon: Settings2,
      badgeClass: "bg-orange-50 text-[#FF7A00] border-orange-200/70 group-hover:bg-gradient-to-br group-hover:from-[#FF7A00] group-hover:to-[#E86C14] group-hover:text-white group-hover:border-transparent",
      tagClass: "bg-orange-50 text-[#E86C14] border-orange-200/60",
      topLine: "bg-gradient-to-r from-[#FF7A00] via-amber-500 to-[#FF7A00]",
      glowClass: "bg-orange-400/10",
      borderHover: "hover:border-[#FF7A00]/60 hover:shadow-[0_20px_45px_-12px_rgba(255,122,0,0.22)]",
      numberColor: "text-orange-500/15 group-hover:text-orange-500/25",
    },
    {
      number: "04",
      tag: "Activation",
      title: "Get Your IT Support Plan",
      description: "We'll outline complete services, scope, assigned engineers, and transparent all-inclusive pricing.",
      icon: CheckCircle2,
      badgeClass: "bg-emerald-50 text-emerald-600 border-emerald-200/70 group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-teal-600 group-hover:text-white group-hover:border-transparent",
      tagClass: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
      topLine: "bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-400",
      glowClass: "bg-emerald-400/10",
      borderHover: "hover:border-emerald-300 hover:shadow-[0_20px_45px_-12px_rgba(16,185,129,0.18)]",
      numberColor: "text-emerald-500/15 group-hover:text-emerald-500/25",
    },
  ];

  return (
    <section className="py-20 md:py-28 relative bg-[#FAF9F6] border-b border-gray-200/80 overflow-hidden">
      {/* Background ambient decorative shapes */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-orange-100/20 via-sky-100/15 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1220] mb-4">
            How Pricing Works
          </h2>
          <p className="text-lg sm:text-xl font-medium text-gray-600">
            A simple, transparent 4-step approach designed to eliminate uncertainty and deliver predictable value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 relative">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div key={idx} className="relative group">
                <div 
                  className={`relative bg-white rounded-3xl p-7 sm:p-8 h-full border border-gray-200/80 ${step.borderHover} transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)]`}
                >
                  {/* Subtle top accent gradient line */}
                  <div className={`absolute top-0 left-0 right-0 h-[3px] ${step.topLine}`} />

                  {/* Ambient hover corner glow */}
                  <div className={`absolute -top-14 -right-14 w-36 h-36 rounded-full ${step.glowClass} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                  <div>
                    {/* Top Row: Icon Badge & Watermark Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 shadow-xs group-hover:scale-110 group-hover:rotate-3 ${step.badgeClass}`}>
                        <IconComponent className="w-6 h-6 transition-transform duration-300" />
                      </div>
                      <span className={`text-4xl sm:text-5xl font-black tracking-tight transition-colors duration-300 select-none ${step.numberColor}`}>
                        {step.number}
                      </span>
                    </div>

                    {/* Step Tag */}
                    <div className="mb-3">
                      <span className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider border ${step.tagClass}`}>
                        {step.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-[#0B1220] group-hover:text-[#172554] transition-colors mb-3 leading-snug">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>

                  {/* Bottom subtle progress indicator */}
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-medium">
                    <span>Phase 0{idx + 1}</span>
                    <span className="font-semibold text-gray-700">0{idx + 1}/04</span>
                  </div>
                </div>

                {/* Desktop Pipeline Connector */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-[40%] -right-3.5 w-7 items-center justify-center -translate-y-1/2 z-20 pointer-events-none">
                    <div className="w-full h-[2px] bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200" />
                    <div className="absolute w-2 h-2 rounded-full bg-gray-300 ring-4 ring-[#FAF9F6]" />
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
