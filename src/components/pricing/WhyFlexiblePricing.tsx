import { Scaling, Target, Settings2, BarChart3 } from "lucide-react";

export function WhyFlexiblePricing() {
  const benefits = [
    {
      title: "Scale as You Grow",
      description: "Add users, devices, and cloud workloads seamlessly as your business expands.",
      icon: Scaling,
      badgeColor: "bg-sky-500/15 text-sky-400 border-sky-400/30 group-hover:bg-sky-500 group-hover:text-white",
      topLine: "bg-gradient-to-r from-sky-400 via-blue-500 to-sky-400",
      glowColor: "bg-sky-500/10",
      hoverBorder: "hover:border-sky-400/40 hover:shadow-[0_15px_30px_-10px_rgba(14,165,233,0.25)]",
    },
    {
      title: "Predictable IT Planning",
      description: "Lock in predictable monthly OPEX without surprise emergency repair invoices.",
      icon: BarChart3,
      badgeColor: "bg-indigo-500/15 text-indigo-400 border-indigo-400/30 group-hover:bg-indigo-500 group-hover:text-white",
      topLine: "bg-gradient-to-r from-indigo-400 via-violet-500 to-indigo-400",
      glowColor: "bg-indigo-500/10",
      hoverBorder: "hover:border-indigo-400/40 hover:shadow-[0_15px_30px_-10px_rgba(99,102,241,0.25)]",
    },
    {
      title: "Right Level of Support",
      description: "Pay only for the services, coverage hours, and SLA response speed your business actually needs.",
      icon: Target,
      badgeColor: "bg-[#FF7A00]/15 text-[#FF7A00] border-[#FF7A00]/30 group-hover:bg-[#FF7A00] group-hover:text-white",
      topLine: "bg-gradient-to-r from-[#FF7A00] via-amber-500 to-[#FF7A00]",
      glowColor: "bg-orange-500/10",
      hoverBorder: "hover:border-[#FF7A00]/50 hover:shadow-[0_15px_30px_-10px_rgba(255,122,0,0.3)]",
    },
    {
      title: "Flexible Service Options",
      description: "Combine infrastructure, cybersecurity, and helpdesk modules tailored to your stack.",
      icon: Settings2,
      badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-400/30 group-hover:bg-emerald-500 group-hover:text-white",
      topLine: "bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-400",
      glowColor: "bg-emerald-500/10",
      hoverBorder: "hover:border-emerald-400/40 hover:shadow-[0_15px_30px_-10px_rgba(16,185,129,0.25)]",
    }
  ];

  return (
    <section className="py-20 md:py-28 relative bg-[#0B1220] overflow-hidden border-b border-white/10">
      {/* Background ambient lighting orbs */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-[#FF7A00]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[550px] h-[550px] bg-sky-500/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="w-full lg:w-5/12 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              Why Choose Flexible IT Pricing?
            </h2>

            <p className="text-xl font-bold text-[#FF7A00] mb-5">
              Your IT Requirements Aren't One-Size-Fits-All
            </p>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed mb-4 font-normal">
              Every business runs a distinct technology environment. The number of active endpoints, branch offices, mission-critical databases, and security compliance obligations all define your ideal IT scope.
            </p>

            <p className="text-base sm:text-lg text-white/70 leading-relaxed font-normal">
              That's why we eliminate rigid one-way contracts with flexible, modular tiers designed to evolve alongside your growth.
            </p>
          </div>

          {/* Right Column: 4 Colorful Cards */}
          <div className="w-full lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={idx} 
                  className={`group relative bg-white/[0.04] backdrop-blur-xl p-7 rounded-3xl border border-white/10 ${benefit.hoverBorder} transition-all duration-300 hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between`}
                >
                  {/* Subtle top accent gradient */}
                  <div className={`absolute top-0 left-0 right-0 h-[2.5px] ${benefit.topLine}`} />
                  
                  {/* Corner ambient glow */}
                  <div className={`absolute -top-12 -right-12 w-28 h-28 rounded-full ${benefit.glowColor} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                  <div>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-5 transition-all duration-300 shadow-2xs group-hover:scale-110 ${benefit.badgeColor}`}>
                      <Icon className="w-6 h-6 transition-transform duration-300" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-white transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-white/65 leading-relaxed font-normal">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

