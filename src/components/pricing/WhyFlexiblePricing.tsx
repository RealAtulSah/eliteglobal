import { Scaling, Target, Settings2, BarChart3 } from "lucide-react";

export function WhyFlexiblePricing() {
  const benefits = [
    {
      title: "Scale as You Grow",
      description: "Add users, devices, and cloud workloads seamlessly as your business expands.",
      icon: Scaling,
    },
    {
      title: "Predictable IT Planning",
      description: "Lock in predictable monthly OPEX without surprise emergency repair invoices.",
      icon: BarChart3,
    },
    {
      title: "Right Level of Support",
      description: "Pay only for the services, coverage hours, and SLA response speed your business actually needs.",
      icon: Target,
    },
    {
      title: "Flexible Service Options",
      description: "Combine infrastructure, cybersecurity, and helpdesk modules tailored to your stack.",
      icon: Settings2,
    }
  ];

  return (
    <section className="py-20 md:py-28 relative bg-[#F4F7FB] overflow-hidden border-b border-slate-200/80">
      {/* Soft light-blue background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E8F2FC] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#0768C7]/6 rounded-full blur-[110px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="w-full lg:w-5/12 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D2547] mb-4 leading-tight">
              Why Choose Flexible IT Pricing?
            </h2>

            <p className="text-xl font-bold text-[#0768C7] mb-5">
              Your IT Requirements Aren&apos;t One-Size-Fits-All
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4 font-normal">
              Every business runs a distinct technology environment. The number of active endpoints, branch offices, mission-critical databases, and security compliance obligations all define your ideal IT scope.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              That&apos;s why we eliminate rigid one-way contracts with flexible, modular tiers designed to evolve alongside your growth.
            </p>
          </div>

          {/* Right Column: 4 White Light Theme Cards */}
          <div className="w-full lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={idx} 
                  className="group relative bg-white p-7 rounded-3xl border border-slate-200 shadow-sm hover:border-[#0768C7]/50 hover:shadow-lg hover:shadow-[#0768C7]/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0D2547] via-[#0768C7] to-[#0D2547]" />

                  <div>
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/20 mb-5 transition-all duration-300 group-hover:bg-[#0768C7] group-hover:text-white group-hover:scale-105">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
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
